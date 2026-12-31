const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/dnoBloqueiaRenovSem.json");
describe("dnoBloqueiaRenovSem", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "dnoBloqueiaRenovSem" + '][' + appContext + '] ' + scenario.kind : "[dnoBloqueiaRenovSem] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "dnoBloqueiaRenovSem", appContext }));
  }
});
