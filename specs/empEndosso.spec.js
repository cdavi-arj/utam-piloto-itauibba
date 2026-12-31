const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/empEndosso.json");
describe("empEndosso", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "empEndosso" + '][' + appContext + '] ' + scenario.kind : "[empEndosso] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "empEndosso", appContext }));
  }
});
