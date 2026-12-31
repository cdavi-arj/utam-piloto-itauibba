const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/patrBloqueiaCotacao.json");
describe("patrBloqueiaCotacao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "patrBloqueiaCotacao" + '][' + appContext + '] ' + scenario.kind : "[patrBloqueiaCotacao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "patrBloqueiaCotacao", appContext }));
  }
});
