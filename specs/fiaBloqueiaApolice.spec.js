const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/fiaBloqueiaApolice.json");
describe("fiaBloqueiaApolice", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "fiaBloqueiaApolice" + '][' + appContext + '] ' + scenario.kind : "[fiaBloqueiaApolice] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "fiaBloqueiaApolice", appContext }));
  }
});
