const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/fiaBloqueiaEndosso.json");
describe("fiaBloqueiaEndosso", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "fiaBloqueiaEndosso" + '][' + appContext + '] ' + scenario.kind : "[fiaBloqueiaEndosso] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "fiaBloqueiaEndosso", appContext }));
  }
});
