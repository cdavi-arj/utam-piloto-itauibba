const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/dnoRenovComAlteracao.json");
describe("dnoRenovComAlteracao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "dnoRenovComAlteracao" + '][' + appContext + '] ' + scenario.kind : "[dnoRenovComAlteracao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "dnoRenovComAlteracao", appContext }));
  }
});
