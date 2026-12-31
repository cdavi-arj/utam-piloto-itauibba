const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/dfiBloqueiaGanha.json");
describe("dfiBloqueiaGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "dfiBloqueiaGanha" + '][' + appContext + '] ' + scenario.kind : "[dfiBloqueiaGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "dfiBloqueiaGanha", appContext }));
  }
});
