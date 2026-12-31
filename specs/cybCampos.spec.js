const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/vgProductDetail");
const scenario = require("../cases/cybCampos.json");
describe("cybCampos", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "cybCampos" + '][' + appContext + '] ' + scenario.kind : "[cybCampos] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "cybCampos", appContext }));
  }
});
