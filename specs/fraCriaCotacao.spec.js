const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/fraCriaCotacao.json");
describe("fraCriaCotacao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "fraCriaCotacao" + '][' + appContext + '] ' + scenario.kind : "[fraCriaCotacao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "fraCriaCotacao", appContext }));
  }
});
