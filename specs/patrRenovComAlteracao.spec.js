const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/patrRenovComAlteracao.json");
describe("patrRenovComAlteracao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "patrRenovComAlteracao" + '][' + appContext + '] ' + scenario.kind : "[patrRenovComAlteracao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "patrRenovComAlteracao", appContext }));
  }
});
