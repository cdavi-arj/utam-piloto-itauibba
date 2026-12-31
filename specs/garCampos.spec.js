const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/vgProductDetail");
const scenario = require("../cases/garCampos.json");
describe("garCampos", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "garCampos" + '][' + appContext + '] ' + scenario.kind : "[garCampos] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "garCampos", appContext }));
  }
});
