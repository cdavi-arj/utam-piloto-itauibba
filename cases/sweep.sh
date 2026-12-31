# Uso: bash cases/sweep.sh FABRICA ID... — um run por cenário, resumo em .utam-state/sweep.tsv
cd "$(dirname "$0")/.." || exit 1
export PATH=/private/tmp/claude-501/s/705308299670/scratchpad/node24/node-v24.24.0-darwin-arm64/bin:$PATH
F=$1; shift
for s in "$@"; do
  bash cases/run.sh "$F" --scenario "$s" >/dev/null 2>&1
  L=$(grep -oE "utam-[a-f0-9]{24}" .utam-state/last-run.log | head -1); R=${L#utam-}
  npm run -s utam -- report --run "$R" | jq -r --arg s "$s" --arg r "$R" '[$s,.status,.cleanupStatus,$r,((.failure.message // ([.failures[]?.error]|join(" | ")) // "")[0:220])]|@tsv' >> .utam-state/sweep.tsv
done
