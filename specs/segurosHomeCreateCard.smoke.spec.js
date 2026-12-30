const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/segurosHomeCreateCard");
const scenario = require("../cases/segurosHomeCreateCard.json");
describe("segurosHomeCreateCard", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "segurosHomeCreateCard" + '][' + appContext + '] ' + scenario.kind : "[segurosHomeCreateCard] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "segurosHomeCreateCard", appContext }));
  }
});
