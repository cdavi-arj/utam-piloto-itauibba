const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/vgProductDetail");
const scenario = require("../cases/empCampos.json");
describe("empCampos", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "empCampos" + '][' + appContext + '] ' + scenario.kind : "[empCampos] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "empCampos", appContext }));
  }
});
