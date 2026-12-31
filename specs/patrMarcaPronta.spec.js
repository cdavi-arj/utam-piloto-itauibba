const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/patrMarcaPronta.json");
describe("patrMarcaPronta", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "patrMarcaPronta" + '][' + appContext + '] ' + scenario.kind : "[patrMarcaPronta] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "patrMarcaPronta", appContext }));
  }
});
