const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/patAvancaProposta.json");
describe("patAvancaProposta", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "patAvancaProposta" + '][' + appContext + '] ' + scenario.kind : "[patAvancaProposta] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "patAvancaProposta", appContext }));
  }
});
