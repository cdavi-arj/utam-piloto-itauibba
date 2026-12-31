const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/viAvancaApolice.json");
describe("viAvancaApolice", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "viAvancaApolice" + '][' + appContext + '] ' + scenario.kind : "[viAvancaApolice] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "viAvancaApolice", appContext }));
  }
});
