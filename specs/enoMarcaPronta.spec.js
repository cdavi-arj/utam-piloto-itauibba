const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/enoMarcaPronta.json");
describe("enoMarcaPronta", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "enoMarcaPronta" + '][' + appContext + '] ' + scenario.kind : "[enoMarcaPronta] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "enoMarcaPronta", appContext }));
  }
});
