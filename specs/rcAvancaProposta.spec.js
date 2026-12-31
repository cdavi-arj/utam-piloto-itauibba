const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/rcAvancaProposta.json");
describe("rcAvancaProposta", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "rcAvancaProposta" + '][' + appContext + '] ' + scenario.kind : "[rcAvancaProposta] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "rcAvancaProposta", appContext }));
  }
});
