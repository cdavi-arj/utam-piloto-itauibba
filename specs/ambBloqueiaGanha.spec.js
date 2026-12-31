const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/ambBloqueiaGanha.json");
describe("ambBloqueiaGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "ambBloqueiaGanha" + '][' + appContext + '] ' + scenario.kind : "[ambBloqueiaGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "ambBloqueiaGanha", appContext }));
  }
});
