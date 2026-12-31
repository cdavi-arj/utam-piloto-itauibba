const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/vgMarcaPronta.json");
describe("vgMarcaPronta", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "vgMarcaPronta" + '][' + appContext + '] ' + scenario.kind : "[vgMarcaPronta] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "vgMarcaPronta", appContext }));
  }
});
