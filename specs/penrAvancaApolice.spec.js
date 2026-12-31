const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/penrAvancaApolice.json");
describe("penrAvancaApolice", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "penrAvancaApolice" + '][' + appContext + '] ' + scenario.kind : "[penrAvancaApolice] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "penrAvancaApolice", appContext }));
  }
});
