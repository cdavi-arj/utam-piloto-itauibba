const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/fiaCriaCotacao.json");
describe("fiaCriaCotacao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "fiaCriaCotacao" + '][' + appContext + '] ' + scenario.kind : "[fiaCriaCotacao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "fiaCriaCotacao", appContext }));
  }
});
