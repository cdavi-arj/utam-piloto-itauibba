const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/segurosHomeCreateCard");
const scenario = require("../cases/segopsHomeNoCreateCard.json");
describe("segopsHomeNoCreateCard", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "segopsHomeNoCreateCard" + '][' + appContext + '] ' + scenario.kind : "[segopsHomeNoCreateCard] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "segopsHomeNoCreateCard", appContext }));
  }
});
