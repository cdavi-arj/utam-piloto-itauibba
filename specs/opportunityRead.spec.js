const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/opportunityRead");
const scenario = require("../cases/opportunityRead.json");
describe("opportunityRead", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "opportunityRead" + '][' + appContext + '] ' + scenario.kind : "[opportunityRead] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "opportunityRead", appContext }));
  }
});
