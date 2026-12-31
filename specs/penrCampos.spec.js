const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/vgProductDetail");
const scenario = require("../cases/penrCampos.json");
describe("penrCampos", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "penrCampos" + '][' + appContext + '] ' + scenario.kind : "[penrCampos] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "penrCampos", appContext }));
  }
});
