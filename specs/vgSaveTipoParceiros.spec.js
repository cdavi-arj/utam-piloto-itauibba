const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/vgProductDetail");
const scenario = require("../cases/vgSaveTipoParceiros.json");
describe("vgSaveTipoParceiros", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "vgSaveTipoParceiros" + '][' + appContext + '] ' + scenario.kind : "[vgSaveTipoParceiros] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "vgSaveTipoParceiros", appContext }));
  }
});
