const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/dfiBloqueiaEndosso.json");
describe("dfiBloqueiaEndosso", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "dfiBloqueiaEndosso" + '][' + appContext + '] ' + scenario.kind : "[dfiBloqueiaEndosso] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "dfiBloqueiaEndosso", appContext }));
  }
});
