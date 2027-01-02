# Liga escrita só durante o run. Uso: bash cases/run.sh FABRICA --scenario ID
cd "$(dirname "$0")/.." || exit 1
node -e 'process.exit(+process.versions.node.split(".")[0]===24?0:1)' || { echo "Use Node 24 no PATH." >&2; exit 1; }
set_cfg(){ jq "$1" utam.project.json > utam.tmp && mv utam.tmp utam.project.json; }
trap 'set_cfg ".allowDataWrites=false|.allowUiWrites=false"' EXIT
F=$1; shift
set_cfg ".allowDataWrites=true|.allowUiWrites=true|.fixtureFactory=\"./fixtures/$F.js\""
npm run -s utam -- run --suite regression "$@" > .utam-state/last-run.log 2>&1; rc=$?
grep -E "✓|✖|^\[chrome.*Error:|evidências:|execução encerrada|Manifesto" .utam-state/last-run.log | tail -30
exit $rc
