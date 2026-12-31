const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/fiaGanha.json");
describe("fiaGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "fiaGanha" + '][' + appContext + '] ' + scenario.kind : "[fiaGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "fiaGanha", appContext }));
  }
});
