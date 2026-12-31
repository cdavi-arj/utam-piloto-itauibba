const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/enoPerdida.json");
describe("enoPerdida", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "enoPerdida" + '][' + appContext + '] ' + scenario.kind : "[enoPerdida] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "enoPerdida", appContext }));
  }
});
