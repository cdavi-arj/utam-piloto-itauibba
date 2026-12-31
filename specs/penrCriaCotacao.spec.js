const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/penrCriaCotacao.json");
describe("penrCriaCotacao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "penrCriaCotacao" + '][' + appContext + '] ' + scenario.kind : "[penrCriaCotacao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "penrCriaCotacao", appContext }));
  }
});
