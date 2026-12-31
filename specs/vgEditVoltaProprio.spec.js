const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/vgProductDetail");
const scenario = require("../cases/vgEditVoltaProprio.json");
describe("vgEditVoltaProprio", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "vgEditVoltaProprio" + '][' + appContext + '] ' + scenario.kind : "[vgEditVoltaProprio] text";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "vgEditVoltaProprio", appContext }));
  }
});
