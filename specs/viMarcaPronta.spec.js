const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/viMarcaPronta.json");
describe("viMarcaPronta", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "viMarcaPronta" + '][' + appContext + '] ' + scenario.kind : "[viMarcaPronta] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "viMarcaPronta", appContext }));
  }
});
