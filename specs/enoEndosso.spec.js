const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/enoEndosso.json");
describe("enoEndosso", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "enoEndosso" + '][' + appContext + '] ' + scenario.kind : "[enoEndosso] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "enoEndosso", appContext }));
  }
});
