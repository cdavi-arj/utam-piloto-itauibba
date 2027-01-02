# Uso: bash cases/sweep.sh FABRICA ID... — um run por cenário, resumo em .utam-state/sweep.tsv
cd "$(dirname "$0")/.." || exit 1
node -e 'process.exit(+process.versions.node.split(".")[0]===24?0:1)' || { echo "Use Node 24 no PATH." >&2; exit 1; }
F=$1; shift
for s in "$@"; do
  bash cases/run.sh "$F" --scenario "$s" >/dev/null 2>&1
  L=$(grep -oE "utam-[a-f0-9]{24}" .utam-state/last-run.log | head -1); R=${L#utam-}
  npm run -s utam -- report --run "$R" | jq -r --arg s "$s" --arg r "$R" '[$s,.status,.cleanupStatus,$r,((.failure.message // ([.failures[]?.error]|join(" | ")) // "")[0:220])]|@tsv' >> .utam-state/sweep.tsv
done
