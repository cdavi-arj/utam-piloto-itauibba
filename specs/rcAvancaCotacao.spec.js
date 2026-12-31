const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/rcAvancaCotacao.json");
describe("rcAvancaCotacao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "rcAvancaCotacao" + '][' + appContext + '] ' + scenario.kind : "[rcAvancaCotacao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "rcAvancaCotacao", appContext }));
  }
});
