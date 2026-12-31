const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/ambGanha.json");
describe("ambGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "ambGanha" + '][' + appContext + '] ' + scenario.kind : "[ambGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "ambGanha", appContext }));
  }
});
