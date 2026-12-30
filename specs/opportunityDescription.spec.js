const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/opportunityRead");
const scenario = require("../cases/opportunityDescription.json");
describe("opportunityDescription", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "opportunityDescription" + '][' + appContext + '] ' + scenario.kind : "[opportunityDescription] persistence";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "opportunityDescription", appContext }));
  }
});
