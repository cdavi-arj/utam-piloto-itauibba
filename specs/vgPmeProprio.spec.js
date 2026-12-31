const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/vgProductDetail");
const scenario = require("../cases/vgPmeProprio.json");
describe("vgPmeProprio", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "vgPmeProprio" + '][' + appContext + '] ' + scenario.kind : "[vgPmeProprio] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "vgPmeProprio", appContext }));
  }
});
