const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/rcPerdida.json");
describe("rcPerdida", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "rcPerdida" + '][' + appContext + '] ' + scenario.kind : "[rcPerdida] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "rcPerdida", appContext }));
  }
});
