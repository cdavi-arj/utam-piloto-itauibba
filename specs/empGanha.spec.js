const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/empGanha.json");
describe("empGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "empGanha" + '][' + appContext + '] ' + scenario.kind : "[empGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "empGanha", appContext }));
  }
});
