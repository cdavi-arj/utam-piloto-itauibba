const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/cybGanha.json");
describe("cybGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "cybGanha" + '][' + appContext + '] ' + scenario.kind : "[cybGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "cybGanha", appContext }));
  }
});
