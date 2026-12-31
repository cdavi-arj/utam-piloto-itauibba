const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/dnoBloqueiaEndosso.json");
describe("dnoBloqueiaEndosso", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "dnoBloqueiaEndosso" + '][' + appContext + '] ' + scenario.kind : "[dnoBloqueiaEndosso] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "dnoBloqueiaEndosso", appContext }));
  }
});
