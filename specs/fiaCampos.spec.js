const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/vgProductDetail");
const scenario = require("../cases/fiaCampos.json");
describe("fiaCampos", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "fiaCampos" + '][' + appContext + '] ' + scenario.kind : "[fiaCampos] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "fiaCampos", appContext }));
  }
});
