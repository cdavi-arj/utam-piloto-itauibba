const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/patRenovComAlteracao.json");
describe("patRenovComAlteracao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "patRenovComAlteracao" + '][' + appContext + '] ' + scenario.kind : "[patRenovComAlteracao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "patRenovComAlteracao", appContext }));
  }
});
