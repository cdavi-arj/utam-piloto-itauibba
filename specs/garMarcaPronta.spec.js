const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/garMarcaPronta.json");
describe("garMarcaPronta", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "garMarcaPronta" + '][' + appContext + '] ' + scenario.kind : "[garMarcaPronta] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "garMarcaPronta", appContext }));
  }
});
