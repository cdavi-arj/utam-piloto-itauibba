const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/vgAvancaApolice.json");
describe("vgAvancaApolice", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "vgAvancaApolice" + '][' + appContext + '] ' + scenario.kind : "[vgAvancaApolice] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "vgAvancaApolice", appContext }));
  }
});
