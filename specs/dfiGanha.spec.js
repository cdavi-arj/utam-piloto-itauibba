const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/dfiGanha.json");
describe("dfiGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "dfiGanha" + '][' + appContext + '] ' + scenario.kind : "[dfiGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "dfiGanha", appContext }));
  }
});
