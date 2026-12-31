const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/patBloqueiaEndosso.json");
describe("patBloqueiaEndosso", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "patBloqueiaEndosso" + '][' + appContext + '] ' + scenario.kind : "[patBloqueiaEndosso] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "patBloqueiaEndosso", appContext }));
  }
});
