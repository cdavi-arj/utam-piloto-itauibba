const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/fraPerdida.json");
describe("fraPerdida", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "fraPerdida" + '][' + appContext + '] ' + scenario.kind : "[fraPerdida] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "fraPerdida", appContext }));
  }
});
