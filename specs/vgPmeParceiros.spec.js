const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/vgProductDetail");
const scenario = require("../cases/vgPmeParceiros.json");
describe("vgPmeParceiros", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "vgPmeParceiros" + '][' + appContext + '] ' + scenario.kind : "[vgPmeParceiros] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "vgPmeParceiros", appContext }));
  }
});
