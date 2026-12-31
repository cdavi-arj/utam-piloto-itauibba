const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/dnoCriaCotacao.json");
describe("dnoCriaCotacao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "dnoCriaCotacao" + '][' + appContext + '] ' + scenario.kind : "[dnoCriaCotacao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "dnoCriaCotacao", appContext }));
  }
});
