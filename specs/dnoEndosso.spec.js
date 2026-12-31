const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/dnoEndosso.json");
describe("dnoEndosso", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "dnoEndosso" + '][' + appContext + '] ' + scenario.kind : "[dnoEndosso] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "dnoEndosso", appContext }));
  }
});
