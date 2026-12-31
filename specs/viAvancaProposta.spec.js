const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/viAvancaProposta.json");
describe("viAvancaProposta", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "viAvancaProposta" + '][' + appContext + '] ' + scenario.kind : "[viAvancaProposta] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "viAvancaProposta", appContext }));
  }
});
