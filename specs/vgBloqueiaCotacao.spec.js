const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/vgBloqueiaCotacao.json");
describe("vgBloqueiaCotacao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "vgBloqueiaCotacao" + '][' + appContext + '] ' + scenario.kind : "[vgBloqueiaCotacao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "vgBloqueiaCotacao", appContext }));
  }
});
