const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/dnoBloqueiaApolice.json");
describe("dnoBloqueiaApolice", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "dnoBloqueiaApolice" + '][' + appContext + '] ' + scenario.kind : "[dnoBloqueiaApolice] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "dnoBloqueiaApolice", appContext }));
  }
});
