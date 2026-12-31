const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/garGanha.json");
describe("garGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "garGanha" + '][' + appContext + '] ' + scenario.kind : "[garGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "garGanha", appContext }));
  }
});
