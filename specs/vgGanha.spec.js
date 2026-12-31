const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/vgGanha.json");
describe("vgGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "vgGanha" + '][' + appContext + '] ' + scenario.kind : "[vgGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "vgGanha", appContext }));
  }
});
