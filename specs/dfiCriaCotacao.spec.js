const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/dfiCriaCotacao.json");
describe("dfiCriaCotacao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "dfiCriaCotacao" + '][' + appContext + '] ' + scenario.kind : "[dfiCriaCotacao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "dfiCriaCotacao", appContext }));
  }
});
