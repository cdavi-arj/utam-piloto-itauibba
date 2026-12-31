const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/fraBloqueiaRenovSem.json");
describe("fraBloqueiaRenovSem", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "fraBloqueiaRenovSem" + '][' + appContext + '] ' + scenario.kind : "[fraBloqueiaRenovSem] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "fraBloqueiaRenovSem", appContext }));
  }
});
