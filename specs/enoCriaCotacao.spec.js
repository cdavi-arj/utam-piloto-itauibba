const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/enoCriaCotacao.json");
describe("enoCriaCotacao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "enoCriaCotacao" + '][' + appContext + '] ' + scenario.kind : "[enoCriaCotacao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "enoCriaCotacao", appContext }));
  }
});
