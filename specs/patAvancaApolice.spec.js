const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/patAvancaApolice.json");
describe("patAvancaApolice", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "patAvancaApolice" + '][' + appContext + '] ' + scenario.kind : "[patAvancaApolice] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "patAvancaApolice", appContext }));
  }
});
