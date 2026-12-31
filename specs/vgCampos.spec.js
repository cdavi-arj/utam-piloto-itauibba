const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/vgProductDetail");
const scenario = require("../cases/vgCampos.json");
describe("vgCampos", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "vgCampos" + '][' + appContext + '] ' + scenario.kind : "[vgCampos] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "vgCampos", appContext }));
  }
});
