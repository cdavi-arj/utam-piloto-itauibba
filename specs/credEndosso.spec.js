const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppPath");
const scenario = require("../cases/credEndosso.json");
describe("credEndosso", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "credEndosso" + '][' + appContext + '] ' + scenario.kind : "[credEndosso] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "credEndosso", appContext }));
  }
});
