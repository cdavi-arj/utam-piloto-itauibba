const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/dnoBloqueiaGanha.json");
describe("dnoBloqueiaGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "dnoBloqueiaGanha" + '][' + appContext + '] ' + scenario.kind : "[dnoBloqueiaGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "dnoBloqueiaGanha", appContext }));
  }
});
