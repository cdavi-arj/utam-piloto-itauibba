const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/opportunityRead");
const scenario = require("../cases/opportunityQuoteCreation.json");
describe("opportunityQuoteCreation", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "opportunityQuoteCreation" + '][' + appContext + '] ' + scenario.kind : "[opportunityQuoteCreation] transition";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "opportunityQuoteCreation", appContext }));
  }
});
