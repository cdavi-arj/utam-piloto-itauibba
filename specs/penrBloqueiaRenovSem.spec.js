const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/penrBloqueiaRenovSem.json");
describe("penrBloqueiaRenovSem", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "penrBloqueiaRenovSem" + '][' + appContext + '] ' + scenario.kind : "[penrBloqueiaRenovSem] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "penrBloqueiaRenovSem", appContext }));
  }
});
