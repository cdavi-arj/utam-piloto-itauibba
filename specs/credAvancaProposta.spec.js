const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/credAvancaProposta.json");
describe("credAvancaProposta", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "credAvancaProposta" + '][' + appContext + '] ' + scenario.kind : "[credAvancaProposta] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "credAvancaProposta", appContext }));
  }
});
