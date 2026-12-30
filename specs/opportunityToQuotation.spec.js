const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/opportunityRead");
const scenario = require("../cases/opportunityToQuotation.json");
describe("opportunityToQuotation", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "opportunityToQuotation" + '][' + appContext + '] ' + scenario.kind : "[opportunityToQuotation] transition";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "opportunityToQuotation", appContext }));
  }
});
