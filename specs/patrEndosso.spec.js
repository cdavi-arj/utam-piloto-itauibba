const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/patrEndosso.json");
describe("patrEndosso", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "patrEndosso" + '][' + appContext + '] ' + scenario.kind : "[patrEndosso] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "patrEndosso", appContext }));
  }
});
