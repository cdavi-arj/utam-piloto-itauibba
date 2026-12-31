const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/penrGanha.json");
describe("penrGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "penrGanha" + '][' + appContext + '] ' + scenario.kind : "[penrGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "penrGanha", appContext }));
  }
});
