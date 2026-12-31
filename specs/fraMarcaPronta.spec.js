const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/fraMarcaPronta.json");
describe("fraMarcaPronta", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "fraMarcaPronta" + '][' + appContext + '] ' + scenario.kind : "[fraMarcaPronta] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "fraMarcaPronta", appContext }));
  }
});
