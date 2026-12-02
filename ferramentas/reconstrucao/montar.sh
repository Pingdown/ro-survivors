#!/bin/bash
# Gera o projeto-fonte completo a partir do jogo compilado.
# uso: ./montar.sh <pasta de saida> [--teste]   (--teste exporta tudo, para os testes automaticos acharem as funcoes)
set -e
cd "$(dirname "$0")"
JOGO=${JOGO:-/home/claude/m/celular}; B=$JOGO/build
OUT=$1; CFG=$OUT.config.json
node nomes-auto.mjs $B ../glossario-auto.json > /dev/null
node montar-config.mjs $B $OUT $CFG > /dev/null
[ "$2" = --teste ] && node -e "const f='$CFG',c=JSON.parse(require('fs').readFileSync(f));c.exportarTudo=true;require('fs').writeFileSync(f,JSON.stringify(c))"
node gerar.mjs $CFG
node nomes-locais.mjs $OUT/src
node desminificar.mjs $OUT/src
node montar-raiz.mjs $JOGO $OUT --link > /dev/null
if [ "$2" != --teste ]; then
  cp -r ../extras/. $OUT/
  R=$OUT/ferramentas/reconstrucao; mkdir -p $R
  cp *.mjs montar.sh ../glossario.json ../glossario-auto.json ../nomes-modulos.json $R/
  mv $OUT/.nomes.json $R/nomes.json
  printf '%s\n' 'Registro de como este codigo foi reconstruido a partir do jogo compilado (nao precisa disto para jogar ou editar).' \
    'montar.sh roda tudo em ordem: nomes-auto -> montar-config -> gerar -> nomes-locais -> desminificar -> montar-raiz.' \
    'glossario.json = nomes dados a mao; glossario-auto.json = nomes automaticos; nomes-modulos.json = nome de cada arquivo;' \
    'nomes.json = nome compilado -> nome novo. Os caminhos das bibliotecas (acorn, eslint-scope, prettier) sao os do ambiente onde rodou.' > $R/LEIA-ME.txt
fi
echo "pronto: $OUT"
