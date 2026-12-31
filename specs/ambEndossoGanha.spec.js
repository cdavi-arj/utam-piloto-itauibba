const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/ambEndossoGanha.json");
describe("ambEndossoGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "ambEndossoGanha" + '][' + appContext + '] ' + scenario.kind : "[ambEndossoGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "ambEndossoGanha", appContext }));
  }
});
