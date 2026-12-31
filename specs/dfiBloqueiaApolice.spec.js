const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/dfiBloqueiaApolice.json");
describe("dfiBloqueiaApolice", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "dfiBloqueiaApolice" + '][' + appContext + '] ' + scenario.kind : "[dfiBloqueiaApolice] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "dfiBloqueiaApolice", appContext }));
  }
});
