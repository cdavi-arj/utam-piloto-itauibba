const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/vgBloqueiaRenovSem.json");
describe("vgBloqueiaRenovSem", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "vgBloqueiaRenovSem" + '][' + appContext + '] ' + scenario.kind : "[vgBloqueiaRenovSem] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "vgBloqueiaRenovSem", appContext }));
  }
});
