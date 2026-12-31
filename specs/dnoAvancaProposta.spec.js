const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/dnoAvancaProposta.json");
describe("dnoAvancaProposta", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "dnoAvancaProposta" + '][' + appContext + '] ' + scenario.kind : "[dnoAvancaProposta] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "dnoAvancaProposta", appContext }));
  }
});
