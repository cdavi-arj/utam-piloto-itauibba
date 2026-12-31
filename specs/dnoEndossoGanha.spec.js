const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/dnoEndossoGanha.json");
describe("dnoEndossoGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "dnoEndossoGanha" + '][' + appContext + '] ' + scenario.kind : "[dnoEndossoGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "dnoEndossoGanha", appContext }));
  }
});
