const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/rcRenovComAlteracao.json");
describe("rcRenovComAlteracao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "rcRenovComAlteracao" + '][' + appContext + '] ' + scenario.kind : "[rcRenovComAlteracao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "rcRenovComAlteracao", appContext }));
  }
});
