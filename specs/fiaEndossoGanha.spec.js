const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/fiaEndossoGanha.json");
describe("fiaEndossoGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "fiaEndossoGanha" + '][' + appContext + '] ' + scenario.kind : "[fiaEndossoGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "fiaEndossoGanha", appContext }));
  }
});
