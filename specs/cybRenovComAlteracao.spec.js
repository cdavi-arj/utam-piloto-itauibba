const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/cybRenovComAlteracao.json");
describe("cybRenovComAlteracao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "cybRenovComAlteracao" + '][' + appContext + '] ' + scenario.kind : "[cybRenovComAlteracao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "cybRenovComAlteracao", appContext }));
  }
});
