const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const piloto = path.join(__dirname, '..');
const kit = path.resolve(process.env.UTAM_KIT || path.join(__dirname, '../../utam-template'));
const appA = '06m000000000001AAA', appB = '06m000000000002AAA';
const IDS = ['segurosHomeCreateCard', 'segopsHomeNoCreateCard', 'opportunityRead', 'opportunityDescription',
  'opportunityToQuotation', 'opportunityDescriptionWait',
  'opportunitySubestipulanteRequired', 'opportunityNegativeLives', 'opportunityQuoteCreation'];

function area(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'utam-piloto-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}
// O mesmo comando do README, com as dependências do kit.
function assemble(destino, config) {
  const env = { ...process.env, UTAM_DISABLE_METRICS: '1' };
  delete env.UTAM_PROJECT_CONFIG;
  const result = spawnSync(process.execPath, [path.join(kit, 'bin/utam-kit.js'), 'assemble', '--consumer', piloto,
    '--include', 'cases,fixtures,piloto,specs,src,scenarios.json', '--config', path.join(piloto, 'piloto/config.json'),
    '--config', config, '--dest', destino, '--reuse-deps'], { env, encoding: 'utf8' });
  if (result.status !== 0) throw new Error(result.stderr || result.stdout);
  return { destino, ...JSON.parse(result.stdout) };
}
function build(t, local) {
  const dir = area(t), config = path.join(dir, 'piloto.local.json');
  if (local) fs.writeFileSync(config, JSON.stringify(local));
  return assemble(path.join(dir, 'montado'), config);
}
const complete = { orgAlias: 'simulado', routeParams: { segurosAppId: appA, segopsAppId: appB } };

test('cópia limpa compila os dois Page Objects e seleciona os nove cenários', t => {
  const result = build(t, complete);
  assert.deepEqual(result.pageObjects.sort(), ['pageObjects/opportunityRead.js', 'pageObjects/segurosHomeCreateCard.js']);
  assert.deepEqual([...result.selected].sort(), [...IDS].sort());
  assert.deepEqual(result.pendentes, {});
  // Os casos dividem a oportunidade na suíte. Valor repetido já estaria gravado antes de salvar.
  const saved = IDS.flatMap(id => require(path.join(result.destino, 'cases', id + '.json')).steps.filter(step => step.action === 'record').map(step => step.expected));
  assert.equal(saved.length, 3);
  assert.equal(new Set(saved).size, 3);
  const { route } = require(path.join(result.destino, 'lib/data'));
  const { routes } = require(path.join(result.destino, 'cases/segurosHomeCreateCard.json'));
  assert.equal(route(routes.IBBA_Seguros, complete), '/lightning/app/' + appA + '/n/IBBA_Seguros');
  const settings = require(path.join(result.destino, 'utam.project.json'));
  assert.equal(result.check.valid, true);
  const version = spawnSync(process.execPath, ['bin/utam-kit.js', 'version'], { cwd: result.destino, encoding: 'utf8' });
  assert.equal(version.status, 0, version.stdout + version.stderr);
  assert.equal(settings.allowUiWrites, false);
  assert.equal(settings.allowDataWrites, false);
});

test('configuração ausente, incompleta ou com ID de outro objeto impede a montagem', t => {
  assert.throws(() => build(t), /Configuração não encontrada: .*piloto\.local\.json/);
  assert.throws(() => build(t, { orgAlias: 'simulado' }), /routeParams\.segurosAppId/);
  assert.throws(() => build(t, { routeParams: { ...complete.routeParams, segopsAppId: '<APP_ID>' } }), /routeParams\.segopsAppId/);
  assert.throws(() => build(t, { routeParams: { ...complete.routeParams, segurosAppId: '001000000000001AAA' } }), /ID de app inválido/);
  const dir = area(t), config = path.join(dir, 'c.json');
  fs.writeFileSync(config, '{}');
  assert.throws(() => assemble(path.join(dir, 'm'), config), /routeParams/);
  assert.equal(fs.existsSync(path.join(dir, 'm')), false);
  assert.throws(() => assemble(path.join(kit, 'montado'), config), /fora do kit/);
});

test('arquivos versionáveis do piloto não trazem IDs de app', () => {
  const root = path.join(__dirname, '..');
  for (const name of ['cases', 'piloto', 'fixtures', 'scenarios.json', 'piloto.local.example.json']) {
    const files = fs.statSync(path.join(root, name)).isFile() ? [name] : fs.readdirSync(path.join(root, name)).map(file => path.join(name, file));
    for (const file of files) assert.doesNotMatch(fs.readFileSync(path.join(root, file), 'utf8'), /\b06m[A-Za-z0-9]{12}/, file);
  }
  assert.match(fs.readFileSync(path.join(root, '.gitignore'), 'utf8'), /\*\.local\.json/);
});

test('limpeza da fábrica aceita a cotação do teste e o criador como membro e bloqueia o resto', t => {
  const { destino } = build(t, complete);
  const run = 'utam-' + 'a'.repeat(24), orgId = '00D000000000001AAA', parent = '006000000000001AAA';
  // Só as relações vêm da fábrica. As consultas de preparação são respondidas aqui.
  // A primeira oportunidade criada é a principal; a segunda é a da cotação pela tela.
  const opportunities = [parent, '006000000000002AAA'];
  let created = 0;
  const { cleanupRelations } = require('../fixtures/opportunity-seguros').create({ run,
    create: object => object === 'Opportunity' ? opportunities[created++] : parent,
    query: soql => [/FROM Opportunity /.test(soql) ? { Name: run, StageName: 'À Iniciar', HU7_EmpresaGrupo__r: {} } : { Id: 'x' }] });
  const stateFile = path.join(destino, 'state.json'), calls = path.join(destino, 'deletes');
  const fake = fs.readFileSync(path.join(kit, 'test/fake-sf.js'), 'utf8');
  // O sf simulado responde à identificação da org; as gravações vão por REST, simuladas pelo fake-fetch do kit.
  fs.writeFileSync(path.join(destino, 'sf'), fake, { mode: 0o755 });
  const previous = { PATH: process.env.PATH, FAKE_SF_STATE: process.env.FAKE_SF_STATE, NODE_OPTIONS: process.env.NODE_OPTIONS };
  t.after(() => { for (const [key, value] of Object.entries(previous)) if (value === undefined) delete process.env[key]; else process.env[key] = value; });
  process.env.PATH = destino + path.delimiter + path.dirname(process.execPath);
  process.env.FAKE_SF_STATE = stateFile;
  process.env.NODE_OPTIONS = require(path.join(kit, 'test/posix')).restStub;
  const fixtures = require(path.join(destino, 'lib/fixtures'));
  const cfg = { baseDir: destino, orgAlias: 'simulado', allowDataWrites: true };
  const creator = '005000000000001AAA', other = '005000000000002AAA';
  const member = UserId => row('OpportunityTeamMember', UserId ? { UserId } : {});
  const row = (type, fields) => ({ attributes: { type }, OpportunityId: parent, CreatedDate: '2026-01-03T00:00:00.000+0000', ...fields });
  const attempt = extra => {
    fs.rmSync(calls, { force: true });
    fs.writeFileSync(stateFile, JSON.stringify({ orgId, sandbox: true, counter: 0, calls, records: {
      ...Object.fromEntries(opportunities.map(id => [id,
        { attributes: { type: 'Opportunity' }, Name: run, CreatedById: creator, CreatedDate: '2026-01-02T00:00:00.000+0000' }])),
      '0Q0000000000001AAA': row('Quote', { Name: run }), ...extra } }));
    const file = fixtures.fileFor(run), owned = opportunities.map(id => ({ object: 'Opportunity', id }));
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify({ run, orgId, alias: 'simulado', records: owned, owned, cleanupRelations }));
    const total = Object.keys(JSON.parse(fs.readFileSync(stateFile)).records).length;
    return { file, total, left: () => Object.keys(JSON.parse(fs.readFileSync(stateFile)).records).length };
  };
  for (const extra of [{ '0Q0000000000002AAA': row('Quote', { Name: 'Cotação de outra pessoa' }) },
    { '00q000000000001AAA': member(other) }, { '00q000000000001AAA': member() },
    { '00q000000000001AAA': member(creator), '00q000000000002AAA': member(other) }]) {
    const { file, total, left } = attempt(extra);
    assert.throws(() => fixtures.cleanup(cfg, run), /Limpeza bloqueada/);
    assert.doesNotMatch(fs.existsSync(calls) ? fs.readFileSync(calls, 'utf8') : '', / DELETE /);
    assert.equal(left(), total);
    assert.ok(fs.existsSync(file));
  }
  // Quem criou a oportunidade é o membro que a automação inclui ao entrar em Cotação.
  const { file, left } = attempt({ '00q000000000001AAA': member(creator) });
  fixtures.cleanup(cfg, run);
  assert.equal(left(), 0);
  assert.equal(fs.existsSync(file), false);
});
