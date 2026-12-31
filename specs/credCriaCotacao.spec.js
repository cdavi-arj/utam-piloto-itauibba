const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/credCriaCotacao.json");
describe("credCriaCotacao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "credCriaCotacao" + '][' + appContext + '] ' + scenario.kind : "[credCriaCotacao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "credCriaCotacao", appContext }));
  }
});
