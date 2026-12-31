const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/cybRenovSemAlteracao.json");
describe("cybRenovSemAlteracao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "cybRenovSemAlteracao" + '][' + appContext + '] ' + scenario.kind : "[cybRenovSemAlteracao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "cybRenovSemAlteracao", appContext }));
  }
});
