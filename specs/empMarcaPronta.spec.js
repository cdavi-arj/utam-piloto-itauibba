const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/empMarcaPronta.json");
describe("empMarcaPronta", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "empMarcaPronta" + '][' + appContext + '] ' + scenario.kind : "[empMarcaPronta] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "empMarcaPronta", appContext }));
  }
});
