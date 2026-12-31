const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/vgProductDetail");
const scenario = require("../cases/ambCampos.json");
describe("ambCampos", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "ambCampos" + '][' + appContext + '] ' + scenario.kind : "[ambCampos] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "ambCampos", appContext }));
  }
});
