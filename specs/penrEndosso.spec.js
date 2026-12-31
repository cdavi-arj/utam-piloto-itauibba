const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/penrEndosso.json");
describe("penrEndosso", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "penrEndosso" + '][' + appContext + '] ' + scenario.kind : "[penrEndosso] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "penrEndosso", appContext }));
  }
});
