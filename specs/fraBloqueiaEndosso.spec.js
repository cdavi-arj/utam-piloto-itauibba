const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/fraBloqueiaEndosso.json");
describe("fraBloqueiaEndosso", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "fraBloqueiaEndosso" + '][' + appContext + '] ' + scenario.kind : "[fraBloqueiaEndosso] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "fraBloqueiaEndosso", appContext }));
  }
});
