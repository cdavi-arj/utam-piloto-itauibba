const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/fiaAvancaProposta.json");
describe("fiaAvancaProposta", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "fiaAvancaProposta" + '][' + appContext + '] ' + scenario.kind : "[fiaAvancaProposta] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "fiaAvancaProposta", appContext }));
  }
});
