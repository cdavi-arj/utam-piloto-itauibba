const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/patrAvancaApolice.json");
describe("patrAvancaApolice", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "patrAvancaApolice" + '][' + appContext + '] ' + scenario.kind : "[patrAvancaApolice] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "patrAvancaApolice", appContext }));
  }
});
