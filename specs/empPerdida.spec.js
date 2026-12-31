const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/empPerdida.json");
describe("empPerdida", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "empPerdida" + '][' + appContext + '] ' + scenario.kind : "[empPerdida] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "empPerdida", appContext }));
  }
});
