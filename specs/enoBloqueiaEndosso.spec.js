const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/enoBloqueiaEndosso.json");
describe("enoBloqueiaEndosso", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "enoBloqueiaEndosso" + '][' + appContext + '] ' + scenario.kind : "[enoBloqueiaEndosso] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "enoBloqueiaEndosso", appContext }));
  }
});
