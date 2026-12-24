# Несколько проверок разом. bash test/run.sh menu save buy ... (сервер на 5190 уже запущен)
cd "$(dirname "$0")/.."
for n in "$@"; do
  ( timeout 56 node "test/$n.mjs" > "test/shots/log_$n.txt" 2>&1; echo "== $n код $?"; grep -E "НЕТ|ПРОБ|ОШИБ|ошибки|всё раб|rror|упало|разные" "test/shots/log_$n.txt" | cut -c1-300 | head -8 ) &
done
wait
