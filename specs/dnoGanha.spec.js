const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/dnoGanha.json");
describe("dnoGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "dnoGanha" + '][' + appContext + '] ' + scenario.kind : "[dnoGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "dnoGanha", appContext }));
  }
});
