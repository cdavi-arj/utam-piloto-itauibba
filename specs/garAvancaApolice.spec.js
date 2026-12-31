const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/garAvancaApolice.json");
describe("garAvancaApolice", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "garAvancaApolice" + '][' + appContext + '] ' + scenario.kind : "[garAvancaApolice] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "garAvancaApolice", appContext }));
  }
});
