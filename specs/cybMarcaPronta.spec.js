const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/cybMarcaPronta.json");
describe("cybMarcaPronta", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "cybMarcaPronta" + '][' + appContext + '] ' + scenario.kind : "[cybMarcaPronta] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "cybMarcaPronta", appContext }));
  }
});
