const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/ambRenovSemAlteracao.json");
describe("ambRenovSemAlteracao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "ambRenovSemAlteracao" + '][' + appContext + '] ' + scenario.kind : "[ambRenovSemAlteracao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "ambRenovSemAlteracao", appContext }));
  }
});
