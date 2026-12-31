const { config } = require('../lib/config');
const { execute } = require('../lib/scenario-runner');
const Page = require("../pages/oppClose");
const scenario = require("../cases/dnoUploadAteConcluir.json");
describe("dnoUploadAteConcluir", () => {
  const contexts = scenario.appContexts?.length ? scenario.appContexts : [null];
  for (const appContext of contexts) {
    const title = appContext ? '[' + "dnoUploadAteConcluir" + '][' + appContext + '] ' + scenario.kind : "[dnoUploadAteConcluir] visibility";
    it(title, async () => execute(config(), Page, { ...scenario, scenarioId: "dnoUploadAteConcluir", appContext }));
  }
});
