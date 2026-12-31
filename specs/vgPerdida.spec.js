const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/vgPerdida.json");
describe("vgPerdida", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "vgPerdida" + '][' + appContext + '] ' + scenario.kind : "[vgPerdida] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "vgPerdida", appContext }));
  }
});
