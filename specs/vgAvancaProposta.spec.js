const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/vgAvancaProposta.json");
describe("vgAvancaProposta", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "vgAvancaProposta" + '][' + appContext + '] ' + scenario.kind : "[vgAvancaProposta] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "vgAvancaProposta", appContext }));
  }
});
