const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/credPerdida.json");
describe("credPerdida", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "credPerdida" + '][' + appContext + '] ' + scenario.kind : "[credPerdida] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "credPerdida", appContext }));
  }
});
