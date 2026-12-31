const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/patrAvancaProposta.json");
describe("patrAvancaProposta", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "patrAvancaProposta" + '][' + appContext + '] ' + scenario.kind : "[patrAvancaProposta] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "patrAvancaProposta", appContext }));
  }
});
