const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/credEndossoGanha.json");
describe("credEndossoGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "credEndossoGanha" + '][' + appContext + '] ' + scenario.kind : "[credEndossoGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "credEndossoGanha", appContext }));
  }
});
