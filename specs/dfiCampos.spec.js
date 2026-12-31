const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/vgProductDetail");
const scenario = require("../cases/dfiCampos.json");
describe("dfiCampos", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "dfiCampos" + '][' + appContext + '] ' + scenario.kind : "[dfiCampos] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "dfiCampos", appContext }));
  }
});
