const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/ambEndosso.json");
describe("ambEndosso", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "ambEndosso" + '][' + appContext + '] ' + scenario.kind : "[ambEndosso] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "ambEndosso", appContext }));
  }
});
