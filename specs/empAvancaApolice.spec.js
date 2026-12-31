const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/empAvancaApolice.json");
describe("empAvancaApolice", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "empAvancaApolice" + '][' + appContext + '] ' + scenario.kind : "[empAvancaApolice] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "empAvancaApolice", appContext }));
  }
});
