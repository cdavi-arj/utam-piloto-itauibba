const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/vgProductDetail");
const scenario = require("../cases/vgEditCancelar.json");
describe("vgEditCancelar", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "vgEditCancelar" + '][' + appContext + '] ' + scenario.kind : "[vgEditCancelar] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "vgEditCancelar", appContext }));
  }
});
