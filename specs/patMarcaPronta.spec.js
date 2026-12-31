const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/patMarcaPronta.json");
describe("patMarcaPronta", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "patMarcaPronta" + '][' + appContext + '] ' + scenario.kind : "[patMarcaPronta] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "patMarcaPronta", appContext }));
  }
});
