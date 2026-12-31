const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/vgCriaCotacao.json");
describe("vgCriaCotacao", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "vgCriaCotacao" + '][' + appContext + '] ' + scenario.kind : "[vgCriaCotacao] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "vgCriaCotacao", appContext }));
  }
});
