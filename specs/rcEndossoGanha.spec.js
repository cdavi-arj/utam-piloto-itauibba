const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/rcEndossoGanha.json");
describe("rcEndossoGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "rcEndossoGanha" + '][' + appContext + '] ' + scenario.kind : "[rcEndossoGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "rcEndossoGanha", appContext }));
  }
});
