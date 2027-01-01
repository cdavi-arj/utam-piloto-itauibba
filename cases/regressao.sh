# Regressão completa, um componente por execução (controle positivo de "oculto" na mesma execução).
# Para se houver menos de 500 MB livres. Resultado em .utam-state/regressao.tsv.
cd "$(dirname "$0")/.." || exit 1; node -e 'process.exit(+process.versions.node.split(".")[0]===24?0:1)' || { echo "Use Node 24 no PATH." >&2; exit 1; }
: > .utam-state/regressao.tsv
for par in product:qz7CancelApolice product:qz7CotacaoPronta product:qz7NovaCotacao product:qz7ProductFields vg:qz7_productDetail product:qz7PathStageManager; do
  fab=${par%%:*}; comp=${par#*:}
  livre=$(df -Pm . | awk 'NR==2{print $4}')
  [ "$livre" -lt 500 ] && { echo "PARADO: ${livre}MB livres antes de $comp" >> .utam-state/regressao.tsv; break; }
  bash cases/run.sh "$fab" --component "$comp" >/dev/null 2>&1
  run=$(grep -oE "utam-[a-f0-9]{24}" .utam-state/last-run.log | head -1); run=${run#utam-}
  cp .utam-state/last-run.log ".utam-state/regressao-$comp.log"
  printf '%s\t%s\t%s\n' "$comp" "$run" "$(node bin/utam-kit.js report --run "$run" | jq -c '[.status,.counts,.cleanupStatus,[.scenarios[]|select(.outcome!="passed")|.id]]')" >> .utam-state/regressao.tsv
done
