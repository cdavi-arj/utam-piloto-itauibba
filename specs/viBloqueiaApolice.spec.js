const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pageObjects/oppPath");
const scenario = require("../cases/viBloqueiaApolice.json");
describe("viBloqueiaApolice", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "viBloqueiaApolice" + '][' + appContext + '] ' + scenario.kind : "[viBloqueiaApolice] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "viBloqueiaApolice", appContext }));
  }
});
