const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/patrPerdida.json");
describe("patrPerdida", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "patrPerdida" + '][' + appContext + '] ' + scenario.kind : "[patrPerdida] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "patrPerdida", appContext }));
  }
});
