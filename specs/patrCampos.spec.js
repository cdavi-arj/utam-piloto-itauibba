const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/vgProductDetail");
const scenario = require("../cases/patrCampos.json");
describe("patrCampos", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "patrCampos" + '][' + appContext + '] ' + scenario.kind : "[patrCampos] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "patrCampos", appContext }));
  }
});
