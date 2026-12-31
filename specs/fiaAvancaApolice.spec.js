const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/fiaAvancaApolice.json");
describe("fiaAvancaApolice", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "fiaAvancaApolice" + '][' + appContext + '] ' + scenario.kind : "[fiaAvancaApolice] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "fiaAvancaApolice", appContext }));
  }
});
