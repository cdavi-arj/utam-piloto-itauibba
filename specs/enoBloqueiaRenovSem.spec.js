const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/enoBloqueiaRenovSem.json");
describe("enoBloqueiaRenovSem", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "enoBloqueiaRenovSem" + '][' + appContext + '] ' + scenario.kind : "[enoBloqueiaRenovSem] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "enoBloqueiaRenovSem", appContext }));
  }
});
