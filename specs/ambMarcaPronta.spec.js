const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/ambMarcaPronta.json");
describe("ambMarcaPronta", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "ambMarcaPronta" + '][' + appContext + '] ' + scenario.kind : "[ambMarcaPronta] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "ambMarcaPronta", appContext }));
  }
});
