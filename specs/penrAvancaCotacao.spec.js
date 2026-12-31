const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/penrAvancaCotacao.json");
describe("penrAvancaCotacao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "penrAvancaCotacao" + '][' + appContext + '] ' + scenario.kind : "[penrAvancaCotacao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "penrAvancaCotacao", appContext }));
  }
});
