const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/vgRenovSemAlteracao.json");
describe("vgRenovSemAlteracao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "vgRenovSemAlteracao" + '][' + appContext + '] ' + scenario.kind : "[vgRenovSemAlteracao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "vgRenovSemAlteracao", appContext }));
  }
});
