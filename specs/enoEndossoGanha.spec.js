const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/enoEndossoGanha.json");
describe("enoEndossoGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "enoEndossoGanha" + '][' + appContext + '] ' + scenario.kind : "[enoEndossoGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "enoEndossoGanha", appContext }));
  }
});
