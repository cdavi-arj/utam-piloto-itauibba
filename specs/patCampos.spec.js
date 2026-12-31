const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/vgProductDetail");
const scenario = require("../cases/patCampos.json");
describe("patCampos", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "patCampos" + '][' + appContext + '] ' + scenario.kind : "[patCampos] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "patCampos", appContext }));
  }
});
