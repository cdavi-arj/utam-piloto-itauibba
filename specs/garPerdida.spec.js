const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/garPerdida.json");
describe("garPerdida", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "garPerdida" + '][' + appContext + '] ' + scenario.kind : "[garPerdida] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "garPerdida", appContext }));
  }
});
