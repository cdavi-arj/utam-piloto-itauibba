const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/fraGanha.json");
describe("fraGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "fraGanha" + '][' + appContext + '] ' + scenario.kind : "[fraGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "fraGanha", appContext }));
  }
});
