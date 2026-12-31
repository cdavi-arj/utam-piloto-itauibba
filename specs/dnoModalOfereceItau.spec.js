const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/dnoModalOfereceItau.json");
describe("dnoModalOfereceItau", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "dnoModalOfereceItau" + '][' + appContext + '] ' + scenario.kind : "[dnoModalOfereceItau] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "dnoModalOfereceItau", appContext }));
  }
});
