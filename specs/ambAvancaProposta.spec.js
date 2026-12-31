const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/ambAvancaProposta.json");
describe("ambAvancaProposta", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "ambAvancaProposta" + '][' + appContext + '] ' + scenario.kind : "[ambAvancaProposta] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "ambAvancaProposta", appContext }));
  }
});
