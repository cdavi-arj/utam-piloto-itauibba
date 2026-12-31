const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/cybPerdida.json");
describe("cybPerdida", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "cybPerdida" + '][' + appContext + '] ' + scenario.kind : "[cybPerdida] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "cybPerdida", appContext }));
  }
});
