const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/patrCriaCotacao.json");
describe("patrCriaCotacao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "patrCriaCotacao" + '][' + appContext + '] ' + scenario.kind : "[patrCriaCotacao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "patrCriaCotacao", appContext }));
  }
});
