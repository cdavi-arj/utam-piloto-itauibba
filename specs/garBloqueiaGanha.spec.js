const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/garBloqueiaGanha.json");
describe("garBloqueiaGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "garBloqueiaGanha" + '][' + appContext + '] ' + scenario.kind : "[garBloqueiaGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "garBloqueiaGanha", appContext }));
  }
});
