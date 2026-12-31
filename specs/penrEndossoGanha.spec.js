const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/penrEndossoGanha.json");
describe("penrEndossoGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "penrEndossoGanha" + '][' + appContext + '] ' + scenario.kind : "[penrEndossoGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "penrEndossoGanha", appContext }));
  }
});
