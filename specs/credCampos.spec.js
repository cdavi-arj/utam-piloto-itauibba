const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/vgProductDetail");
const scenario = require("../cases/credCampos.json");
describe("credCampos", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "credCampos" + '][' + appContext + '] ' + scenario.kind : "[credCampos] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "credCampos", appContext }));
  }
});
