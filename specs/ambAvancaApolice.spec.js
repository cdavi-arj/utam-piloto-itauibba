const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/ambAvancaApolice.json");
describe("ambAvancaApolice", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "ambAvancaApolice" + '][' + appContext + '] ' + scenario.kind : "[ambAvancaApolice] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "ambAvancaApolice", appContext }));
  }
});
