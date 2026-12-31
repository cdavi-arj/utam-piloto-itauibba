const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/patrAvancaCotacao.json");
describe("patrAvancaCotacao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "patrAvancaCotacao" + '][' + appContext + '] ' + scenario.kind : "[patrAvancaCotacao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "patrAvancaCotacao", appContext }));
  }
});
