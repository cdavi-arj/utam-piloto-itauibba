const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/opportunityRead");
const scenario = require("../cases/opportunityDescriptionWait.json");
describe("opportunityDescriptionWait", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "opportunityDescriptionWait" + '][' + appContext + '] ' + scenario.kind : "[opportunityDescriptionWait] persistence";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "opportunityDescriptionWait", appContext }));
  }
});
