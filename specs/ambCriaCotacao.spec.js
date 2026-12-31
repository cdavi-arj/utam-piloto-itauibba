const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/ambCriaCotacao.json");
describe("ambCriaCotacao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "ambCriaCotacao" + '][' + appContext + '] ' + scenario.kind : "[ambCriaCotacao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "ambCriaCotacao", appContext }));
  }
});
