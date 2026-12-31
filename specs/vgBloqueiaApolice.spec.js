const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/vgBloqueiaApolice.json");
describe("vgBloqueiaApolice", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "vgBloqueiaApolice" + '][' + appContext + '] ' + scenario.kind : "[vgBloqueiaApolice] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "vgBloqueiaApolice", appContext }));
  }
});
