const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/dnoRenovSemAlteracao.json");
describe("dnoRenovSemAlteracao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "dnoRenovSemAlteracao" + '][' + appContext + '] ' + scenario.kind : "[dnoRenovSemAlteracao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "dnoRenovSemAlteracao", appContext }));
  }
});
