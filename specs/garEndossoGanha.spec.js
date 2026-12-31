const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/garEndossoGanha.json");
describe("garEndossoGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "garEndossoGanha" + '][' + appContext + '] ' + scenario.kind : "[garEndossoGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "garEndossoGanha", appContext }));
  }
});
