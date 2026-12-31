const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/rcBloqueiaRenovSem.json");
describe("rcBloqueiaRenovSem", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "rcBloqueiaRenovSem" + '][' + appContext + '] ' + scenario.kind : "[rcBloqueiaRenovSem] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "rcBloqueiaRenovSem", appContext }));
  }
});
