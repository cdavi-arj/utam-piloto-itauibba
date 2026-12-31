const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/vgProductDetail");
const scenario = require("../cases/vgEditModalidadeApc.json");
describe("vgEditModalidadeApc", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "vgEditModalidadeApc" + '][' + appContext + '] ' + scenario.kind : "[vgEditModalidadeApc] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "vgEditModalidadeApc", appContext }));
  }
});
