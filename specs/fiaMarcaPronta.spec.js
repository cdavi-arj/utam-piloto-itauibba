const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/fiaMarcaPronta.json");
describe("fiaMarcaPronta", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "fiaMarcaPronta" + '][' + appContext + '] ' + scenario.kind : "[fiaMarcaPronta] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "fiaMarcaPronta", appContext }));
  }
});
