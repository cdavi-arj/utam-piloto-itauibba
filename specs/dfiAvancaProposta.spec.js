const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/dfiAvancaProposta.json");
describe("dfiAvancaProposta", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "dfiAvancaProposta" + '][' + appContext + '] ' + scenario.kind : "[dfiAvancaProposta] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "dfiAvancaProposta", appContext }));
  }
});
