const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/dnoCancelSemAnexo.json");
describe("dnoCancelSemAnexo", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "dnoCancelSemAnexo" + '][' + appContext + '] ' + scenario.kind : "[dnoCancelSemAnexo] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "dnoCancelSemAnexo", appContext }));
  }
});
