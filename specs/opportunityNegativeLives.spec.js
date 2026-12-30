const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/opportunityRead");
const scenario = require("../cases/opportunityNegativeLives.json");
describe("opportunityNegativeLives", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "opportunityNegativeLives" + '][' + appContext + '] ' + scenario.kind : "[opportunityNegativeLives] persistence";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "opportunityNegativeLives", appContext }));
  }
});
