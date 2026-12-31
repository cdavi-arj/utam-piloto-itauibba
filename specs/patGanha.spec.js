const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/patGanha.json");
describe("patGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "patGanha" + '][' + appContext + '] ' + scenario.kind : "[patGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "patGanha", appContext }));
  }
});
