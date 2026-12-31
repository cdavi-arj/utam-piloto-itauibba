const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/patrBloqueiaRenovSem.json");
describe("patrBloqueiaRenovSem", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "patrBloqueiaRenovSem" + '][' + appContext + '] ' + scenario.kind : "[patrBloqueiaRenovSem] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "patrBloqueiaRenovSem", appContext }));
  }
});
