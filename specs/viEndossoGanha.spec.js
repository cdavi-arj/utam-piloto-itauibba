const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/viEndossoGanha.json");
describe("viEndossoGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "viEndossoGanha" + '][' + appContext + '] ' + scenario.kind : "[viEndossoGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "viEndossoGanha", appContext }));
  }
});
