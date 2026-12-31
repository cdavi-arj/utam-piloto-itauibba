const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/fiaBloqueiaGanha.json");
describe("fiaBloqueiaGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "fiaBloqueiaGanha" + '][' + appContext + '] ' + scenario.kind : "[fiaBloqueiaGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "fiaBloqueiaGanha", appContext }));
  }
});
