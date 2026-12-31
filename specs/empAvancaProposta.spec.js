const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/empAvancaProposta.json");
describe("empAvancaProposta", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "empAvancaProposta" + '][' + appContext + '] ' + scenario.kind : "[empAvancaProposta] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "empAvancaProposta", appContext }));
  }
});
