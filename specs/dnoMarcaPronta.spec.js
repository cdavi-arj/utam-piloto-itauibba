const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/novaCotacao");
const scenario = require("../cases/dnoMarcaPronta.json");
describe("dnoMarcaPronta", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "dnoMarcaPronta" + '][' + appContext + '] ' + scenario.kind : "[dnoMarcaPronta] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "dnoMarcaPronta", appContext }));
  }
});
