const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/viBloqueiaGanha.json");
describe("viBloqueiaGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "viBloqueiaGanha" + '][' + appContext + '] ' + scenario.kind : "[viBloqueiaGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "viBloqueiaGanha", appContext }));
  }
});
