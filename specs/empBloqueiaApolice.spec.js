const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/empBloqueiaApolice.json");
describe("empBloqueiaApolice", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "empBloqueiaApolice" + '][' + appContext + '] ' + scenario.kind : "[empBloqueiaApolice] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "empBloqueiaApolice", appContext }));
  }
});
