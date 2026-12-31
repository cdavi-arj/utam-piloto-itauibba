const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/fiaBloqueiaRenovSem.json");
describe("fiaBloqueiaRenovSem", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "fiaBloqueiaRenovSem" + '][' + appContext + '] ' + scenario.kind : "[fiaBloqueiaRenovSem] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "fiaBloqueiaRenovSem", appContext }));
  }
});
