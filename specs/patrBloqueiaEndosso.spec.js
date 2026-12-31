const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/patrBloqueiaEndosso.json");
describe("patrBloqueiaEndosso", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "patrBloqueiaEndosso" + '][' + appContext + '] ' + scenario.kind : "[patrBloqueiaEndosso] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "patrBloqueiaEndosso", appContext }));
  }
});
