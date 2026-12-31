const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/fraRenovComAlteracao.json");
describe("fraRenovComAlteracao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "fraRenovComAlteracao" + '][' + appContext + '] ' + scenario.kind : "[fraRenovComAlteracao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "fraRenovComAlteracao", appContext }));
  }
});
