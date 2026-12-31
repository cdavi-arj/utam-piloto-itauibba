const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const piloto = path.join(__dirname, '..');
const kit = path.resolve(process.env.UTAM_KIT || path.join(__dirname, '../../utam-template'));
const INCLUDE = 'cases,fixtures,pages,specs,src,scenarios.json,scenarios.generated.json';
const local = { orgAlias: 'simulado', routeParams: { segurosApp: '06m000000000001AAA',
  vgPmeProprio: '006000000000001AAA', vgPmeParceiros: '006000000000002AAA', vgForaPme: '006000000000003AAA' } };

function area(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'utam-piloto-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}
// O mesmo comando do README, com as dependências do kit.
function assemble(t, settings) {
  const dir = area(t), config = path.join(dir, 'piloto.local.json'), destino = path.join(dir, 'montado');
  if (settings) fs.writeFileSync(config, JSON.stringify(settings));
  const env = { ...process.env, UTAM_DISABLE_METRICS: '1' };
  delete env.UTAM_PROJECT_CONFIG;
  const result = spawnSync(process.execPath, [path.join(kit, 'bin/utam-kit.js'), 'assemble', '--consumer', piloto,
    '--include', INCLUDE, '--config', path.join(piloto, 'piloto/config.json'), '--config', config,
    '--dest', destino, '--reuse-deps'], { env, encoding: 'utf8' });
  if (result.status !== 0) throw new Error(result.stderr || result.stdout);
  return { destino, ...JSON.parse(result.stdout) };
}

test('cópia montada compila os Page Objects e seleciona os 273 cenários do catálogo', t => {
  const result = assemble(t, local);
  const catalog = require(path.join(piloto, 'scenarios.json'));
  assert.equal(result.selected.length, 273);
  assert.deepEqual([...result.selected].sort(), catalog.map(item => item.id).sort());
  assert.deepEqual(result.pendentes, {});
  assert.equal(result.pageObjects.length, 4);
  assert.equal(result.check.valid, true);
  const settings = require(path.join(result.destino, 'utam.project.json'));
  assert.equal(settings.allowDataWrites, false);
  assert.equal(settings.allowUiWrites, false);
});

test('sem a configuração local, ou sem os registros de VG, a montagem para', t => {
  assert.throws(() => assemble(t), /Configuração não encontrada/);
  const { vgForaPme, ...routeParams } = local.routeParams;
  assert.throws(() => assemble(t, { ...local, routeParams }), /routeParams\.vgForaPme/);
});

test('arquivos versionados não trazem IDs da org nem alias preenchido', () => {
  const files = name => fs.statSync(path.join(piloto, name)).isFile() ? [name]
    : fs.readdirSync(path.join(piloto, name)).flatMap(file => files(path.join(name, file)));
  for (const file of ['cases', 'specs', 'src', 'pages', 'fixtures', 'piloto', 'scenarios.json', 'scenarios.generated.json'].flatMap(files))
    assert.doesNotMatch(fs.readFileSync(path.join(piloto, file), 'utf8'), /['"]0[0-9A-Za-z]{2}(?!0{9})[0-9A-Za-z]{12}([0-9A-Za-z]{3})?['"]/, file);
  const example = require(path.join(piloto, 'piloto.local.example.json'));
  assert.equal(example.orgAlias, '');
  assert.ok(Object.values(example.routeParams).every(value => value === ''));
  assert.match(fs.readFileSync(path.join(piloto, '.gitignore'), 'utf8'), /\*\.local\.json/);
});
