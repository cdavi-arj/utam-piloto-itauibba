const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/cybAvancaApolice.json");
describe("cybAvancaApolice", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "cybAvancaApolice" + '][' + appContext + '] ' + scenario.kind : "[cybAvancaApolice] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "cybAvancaApolice", appContext }));
  }
});
