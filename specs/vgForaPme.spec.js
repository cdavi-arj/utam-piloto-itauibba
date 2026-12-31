const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/vgProductDetail");
const scenario = require("../cases/vgForaPme.json");
describe("vgForaPme", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "vgForaPme" + '][' + appContext + '] ' + scenario.kind : "[vgForaPme] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "vgForaPme", appContext }));
  }
});
