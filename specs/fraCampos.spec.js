const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/vgProductDetail");
const scenario = require("../cases/fraCampos.json");
describe("fraCampos", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "fraCampos" + '][' + appContext + '] ' + scenario.kind : "[fraCampos] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "fraCampos", appContext }));
  }
});
