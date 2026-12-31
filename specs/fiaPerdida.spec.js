const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/fiaPerdida.json");
describe("fiaPerdida", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "fiaPerdida" + '][' + appContext + '] ' + scenario.kind : "[fiaPerdida] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "fiaPerdida", appContext }));
  }
});
