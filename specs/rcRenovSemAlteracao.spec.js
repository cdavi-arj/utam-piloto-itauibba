const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/rcRenovSemAlteracao.json");
describe("rcRenovSemAlteracao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "rcRenovSemAlteracao" + '][' + appContext + '] ' + scenario.kind : "[rcRenovSemAlteracao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "rcRenovSemAlteracao", appContext }));
  }
});
