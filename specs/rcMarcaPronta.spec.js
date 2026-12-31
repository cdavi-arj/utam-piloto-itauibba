const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/rcMarcaPronta.json");
describe("rcMarcaPronta", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "rcMarcaPronta" + '][' + appContext + '] ' + scenario.kind : "[rcMarcaPronta] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "rcMarcaPronta", appContext }));
  }
});
