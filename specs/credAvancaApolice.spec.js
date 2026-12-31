const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/credAvancaApolice.json");
describe("credAvancaApolice", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "credAvancaApolice" + '][' + appContext + '] ' + scenario.kind : "[credAvancaApolice] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "credAvancaApolice", appContext }));
  }
});
