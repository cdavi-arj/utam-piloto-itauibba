const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/rcEndosso.json");
describe("rcEndosso", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "rcEndosso" + '][' + appContext + '] ' + scenario.kind : "[rcEndosso] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "rcEndosso", appContext }));
  }
});
