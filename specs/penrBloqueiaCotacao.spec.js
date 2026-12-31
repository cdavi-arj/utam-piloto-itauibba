const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/penrBloqueiaCotacao.json");
describe("penrBloqueiaCotacao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "penrBloqueiaCotacao" + '][' + appContext + '] ' + scenario.kind : "[penrBloqueiaCotacao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "penrBloqueiaCotacao", appContext }));
  }
});
