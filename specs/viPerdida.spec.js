const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/viPerdida.json");
describe("viPerdida", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "viPerdida" + '][' + appContext + '] ' + scenario.kind : "[viPerdida] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "viPerdida", appContext }));
  }
});
