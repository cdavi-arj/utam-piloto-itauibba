const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/penrAvancaProposta.json");
describe("penrAvancaProposta", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "penrAvancaProposta" + '][' + appContext + '] ' + scenario.kind : "[penrAvancaProposta] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "penrAvancaProposta", appContext }));
  }
});
