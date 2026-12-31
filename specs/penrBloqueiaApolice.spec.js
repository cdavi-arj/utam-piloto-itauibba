const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/penrBloqueiaApolice.json");
describe("penrBloqueiaApolice", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "penrBloqueiaApolice" + '][' + appContext + '] ' + scenario.kind : "[penrBloqueiaApolice] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "penrBloqueiaApolice", appContext }));
  }
});
