const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/credGanha.json");
describe("credGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "credGanha" + '][' + appContext + '] ' + scenario.kind : "[credGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "credGanha", appContext }));
  }
});
