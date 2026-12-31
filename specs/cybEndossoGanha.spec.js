const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/cybEndossoGanha.json");
describe("cybEndossoGanha", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "cybEndossoGanha" + '][' + appContext + '] ' + scenario.kind : "[cybEndossoGanha] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "cybEndossoGanha", appContext }));
  }
});
