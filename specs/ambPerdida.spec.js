const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/ambPerdida.json");
describe("ambPerdida", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "ambPerdida" + '][' + appContext + '] ' + scenario.kind : "[ambPerdida] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "ambPerdida", appContext }));
  }
});
