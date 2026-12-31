const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/empRenovSemAlteracao.json");
describe("empRenovSemAlteracao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "empRenovSemAlteracao" + '][' + appContext + '] ' + scenario.kind : "[empRenovSemAlteracao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "empRenovSemAlteracao", appContext }));
  }
});
