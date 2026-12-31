const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/enoRenovSemAlteracao.json");
describe("enoRenovSemAlteracao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "enoRenovSemAlteracao" + '][' + appContext + '] ' + scenario.kind : "[enoRenovSemAlteracao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "enoRenovSemAlteracao", appContext }));
  }
});
