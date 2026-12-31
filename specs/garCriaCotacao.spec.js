const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/garCriaCotacao.json");
describe("garCriaCotacao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "garCriaCotacao" + '][' + appContext + '] ' + scenario.kind : "[garCriaCotacao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "garCriaCotacao", appContext }));
  }
});
