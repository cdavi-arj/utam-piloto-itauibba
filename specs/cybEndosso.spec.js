const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/cybEndosso.json");
describe("cybEndosso", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "cybEndosso" + '][' + appContext + '] ' + scenario.kind : "[cybEndosso] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "cybEndosso", appContext }));
  }
});
