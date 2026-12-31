const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/empCriaCotacao.json");
describe("empCriaCotacao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "empCriaCotacao" + '][' + appContext + '] ' + scenario.kind : "[empCriaCotacao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "empCriaCotacao", appContext }));
  }
});
