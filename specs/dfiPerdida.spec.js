const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/dfiPerdida.json");
describe("dfiPerdida", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "dfiPerdida" + '][' + appContext + '] ' + scenario.kind : "[dfiPerdida] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "dfiPerdida", appContext }));
  }
});
