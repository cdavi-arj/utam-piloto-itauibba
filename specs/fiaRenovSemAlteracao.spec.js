const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/fiaRenovSemAlteracao.json");
describe("fiaRenovSemAlteracao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "fiaRenovSemAlteracao" + '][' + appContext + '] ' + scenario.kind : "[fiaRenovSemAlteracao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "fiaRenovSemAlteracao", appContext }));
  }
});
