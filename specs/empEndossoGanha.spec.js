const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/empEndossoGanha.json");
describe("empEndossoGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "empEndossoGanha" + '][' + appContext + '] ' + scenario.kind : "[empEndossoGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "empEndossoGanha", appContext }));
  }
});
