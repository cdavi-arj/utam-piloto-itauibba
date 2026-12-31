const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/patrBloqueiaApolice.json");
describe("patrBloqueiaApolice", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "patrBloqueiaApolice" + '][' + appContext + '] ' + scenario.kind : "[patrBloqueiaApolice] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "patrBloqueiaApolice", appContext }));
  }
});
