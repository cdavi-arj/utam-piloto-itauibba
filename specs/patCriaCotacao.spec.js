const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/patCriaCotacao.json");
describe("patCriaCotacao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "patCriaCotacao" + '][' + appContext + '] ' + scenario.kind : "[patCriaCotacao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "patCriaCotacao", appContext }));
  }
});
