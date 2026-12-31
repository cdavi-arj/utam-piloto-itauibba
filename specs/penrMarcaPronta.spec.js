const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/penrMarcaPronta.json");
describe("penrMarcaPronta", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "penrMarcaPronta" + '][' + appContext + '] ' + scenario.kind : "[penrMarcaPronta] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "penrMarcaPronta", appContext }));
  }
});
