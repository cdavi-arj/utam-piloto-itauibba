const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/empBloqueiaGanha.json");
describe("empBloqueiaGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "empBloqueiaGanha" + '][' + appContext + '] ' + scenario.kind : "[empBloqueiaGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "empBloqueiaGanha", appContext }));
  }
});
