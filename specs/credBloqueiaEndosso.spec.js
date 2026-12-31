const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/credBloqueiaEndosso.json");
describe("credBloqueiaEndosso", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "credBloqueiaEndosso" + '][' + appContext + '] ' + scenario.kind : "[credBloqueiaEndosso] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "credBloqueiaEndosso", appContext }));
  }
});
