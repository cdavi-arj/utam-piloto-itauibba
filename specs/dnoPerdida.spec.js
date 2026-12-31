const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/dnoPerdida.json");
describe("dnoPerdida", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "dnoPerdida" + '][' + appContext + '] ' + scenario.kind : "[dnoPerdida] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "dnoPerdida", appContext }));
  }
});
