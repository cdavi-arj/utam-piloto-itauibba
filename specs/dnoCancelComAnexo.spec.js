const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/dnoCancelComAnexo.json");
describe("dnoCancelComAnexo", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "dnoCancelComAnexo" + '][' + appContext + '] ' + scenario.kind : "[dnoCancelComAnexo] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "dnoCancelComAnexo", appContext }));
  }
});
