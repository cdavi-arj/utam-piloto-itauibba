const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/vgProductDetail");
const scenario = require("../cases/enoCampos.json");
describe("enoCampos", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "enoCampos" + '][' + appContext + '] ' + scenario.kind : "[enoCampos] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "enoCampos", appContext }));
  }
});
