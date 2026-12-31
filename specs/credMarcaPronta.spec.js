const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/credMarcaPronta.json");
describe("credMarcaPronta", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "credMarcaPronta" + '][' + appContext + '] ' + scenario.kind : "[credMarcaPronta] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "credMarcaPronta", appContext }));
  }
});
