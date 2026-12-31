const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/fraAvancaCotacao.json");
describe("fraAvancaCotacao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "fraAvancaCotacao" + '][' + appContext + '] ' + scenario.kind : "[fraAvancaCotacao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "fraAvancaCotacao", appContext }));
  }
});
