const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/enoGanha.json");
describe("enoGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "enoGanha" + '][' + appContext + '] ' + scenario.kind : "[enoGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "enoGanha", appContext }));
  }
});
