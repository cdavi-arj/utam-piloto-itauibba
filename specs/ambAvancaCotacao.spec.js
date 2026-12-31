const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/ambAvancaCotacao.json");
describe("ambAvancaCotacao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "ambAvancaCotacao" + '][' + appContext + '] ' + scenario.kind : "[ambAvancaCotacao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "ambAvancaCotacao", appContext }));
  }
});
