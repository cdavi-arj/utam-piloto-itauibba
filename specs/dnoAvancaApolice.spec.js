const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/dnoAvancaApolice.json");
describe("dnoAvancaApolice", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "dnoAvancaApolice" + '][' + appContext + '] ' + scenario.kind : "[dnoAvancaApolice] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "dnoAvancaApolice", appContext }));
  }
});
