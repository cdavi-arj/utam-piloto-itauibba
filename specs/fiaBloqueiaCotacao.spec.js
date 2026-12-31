const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/fiaBloqueiaCotacao.json");
describe("fiaBloqueiaCotacao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "fiaBloqueiaCotacao" + '][' + appContext + '] ' + scenario.kind : "[fiaBloqueiaCotacao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "fiaBloqueiaCotacao", appContext }));
  }
});
