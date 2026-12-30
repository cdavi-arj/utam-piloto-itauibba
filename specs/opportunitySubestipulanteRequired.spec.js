const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/opportunityRead");
const scenario = require("../cases/opportunitySubestipulanteRequired.json");
describe("opportunitySubestipulanteRequired", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "opportunitySubestipulanteRequired" + '][' + appContext + '] ' + scenario.kind : "[opportunitySubestipulanteRequired] required";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "opportunitySubestipulanteRequired", appContext }));
  }
});
