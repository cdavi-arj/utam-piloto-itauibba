const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/vgBloqueiaGanha.json");
describe("vgBloqueiaGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "vgBloqueiaGanha" + '][' + appContext + '] ' + scenario.kind : "[vgBloqueiaGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "vgBloqueiaGanha", appContext }));
  }
});
