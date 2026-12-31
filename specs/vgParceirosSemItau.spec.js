const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/vgParceirosSemItau.json");
describe("vgParceirosSemItau", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "vgParceirosSemItau" + '][' + appContext + '] ' + scenario.kind : "[vgParceirosSemItau] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "vgParceirosSemItau", appContext }));
  }
});
