const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/vgProductDetail");
const scenario = require("../cases/vgSaveModalidadeApc.json");
describe("vgSaveModalidadeApc", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "vgSaveModalidadeApc" + '][' + appContext + '] ' + scenario.kind : "[vgSaveModalidadeApc] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "vgSaveModalidadeApc", appContext }));
  }
});
