const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/credRenovSemAlteracao.json");
describe("credRenovSemAlteracao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "credRenovSemAlteracao" + '][' + appContext + '] ' + scenario.kind : "[credRenovSemAlteracao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "credRenovSemAlteracao", appContext }));
  }
});
