const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/fiaRenovComAlteracao.json");
describe("fiaRenovComAlteracao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "fiaRenovComAlteracao" + '][' + appContext + '] ' + scenario.kind : "[fiaRenovComAlteracao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "fiaRenovComAlteracao", appContext }));
  }
});
