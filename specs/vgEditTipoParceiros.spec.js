const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/vgProductDetail");
const scenario = require("../cases/vgEditTipoParceiros.json");
describe("vgEditTipoParceiros", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "vgEditTipoParceiros" + '][' + appContext + '] ' + scenario.kind : "[vgEditTipoParceiros] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "vgEditTipoParceiros", appContext }));
  }
});
