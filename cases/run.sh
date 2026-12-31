# Liga escrita só durante o run. Uso: bash cases/run.sh FABRICA --scenario ID
cd "$(dirname "$0")/.." || exit 1
export PATH=/private/tmp/claude-501/s/705308299670/scratchpad/node24/node-v24.24.0-darwin-arm64/bin:$PATH
set_cfg(){ jq "$1" utam.project.json > utam.tmp && mv utam.tmp utam.project.json; }
trap 'set_cfg ".allowDataWrites=false|.allowUiWrites=false"' EXIT
F=$1; shift
set_cfg ".allowDataWrites=true|.allowUiWrites=true|.fixtureFactory=\"./fixtures/$F.js\""
npm run -s utam -- run --suite regression "$@" > .utam-state/last-run.log 2>&1; rc=$?
grep -E "✓|✖|^\[chrome.*Error:|evidências:|execução encerrada|Manifesto" .utam-state/last-run.log | tail -30
exit $rc
