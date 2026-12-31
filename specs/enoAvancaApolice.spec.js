const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/enoAvancaApolice.json");
describe("enoAvancaApolice", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "enoAvancaApolice" + '][' + appContext + '] ' + scenario.kind : "[enoAvancaApolice] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "enoAvancaApolice", appContext }));
  }
});
