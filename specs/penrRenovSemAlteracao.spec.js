const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/penrRenovSemAlteracao.json");
describe("penrRenovSemAlteracao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "penrRenovSemAlteracao" + '][' + appContext + '] ' + scenario.kind : "[penrRenovSemAlteracao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "penrRenovSemAlteracao", appContext }));
  }
});
