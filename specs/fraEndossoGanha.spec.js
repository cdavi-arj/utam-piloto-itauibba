const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/fraEndossoGanha.json");
describe("fraEndossoGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "fraEndossoGanha" + '][' + appContext + '] ' + scenario.kind : "[fraEndossoGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "fraEndossoGanha", appContext }));
  }
});
