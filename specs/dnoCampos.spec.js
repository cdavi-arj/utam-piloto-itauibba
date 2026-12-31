const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/vgProductDetail");
const scenario = require("../cases/dnoCampos.json");
describe("dnoCampos", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "dnoCampos" + '][' + appContext + '] ' + scenario.kind : "[dnoCampos] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "dnoCampos", appContext }));
  }
});
