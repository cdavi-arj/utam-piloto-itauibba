const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/penrBloqueiaEndosso.json");
describe("penrBloqueiaEndosso", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "penrBloqueiaEndosso" + '][' + appContext + '] ' + scenario.kind : "[penrBloqueiaEndosso] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "penrBloqueiaEndosso", appContext }));
  }
});
