const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/dfiBloqueiaCotacao.json");
describe("dfiBloqueiaCotacao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "dfiBloqueiaCotacao" + '][' + appContext + '] ' + scenario.kind : "[dfiBloqueiaCotacao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "dfiBloqueiaCotacao", appContext }));
  }
});
