#!/bin/bash
# Teste de instalacao do APK em tamanho real: mesmos nomes e tamanhos dos arquivos do jogo, com conteudo aleatorio
# (os arquivos do Ragnarok nao ficam no repositorio). Mostra se um APK desse tamanho instala em cada versao do Android.
set -x
cd "$(dirname "$0")/.."
OUT=resultado; T=obj-completo
mkdir -p $OUT $T/jogo
# texto (js, css, json, html) com conteudo aleatorio em ASCII; o resto com bytes aleatorios
while read -r tam caminho; do
  mkdir -p "$T/jogo/$(dirname "$caminho")"
  case "$caminho" in
    *.js|*.css|*.json|*.html|*.txt) head -c "$tam" /dev/urandom | base64 -w0 | head -c "$tam" > "$T/jogo/$caminho" ;;
    *) head -c "$tam" /dev/urandom > "$T/jogo/$caminho" ;;
  esac
done < android/teste/arquivos.txt
cp index.html $T/jogo/index.html
keytool -genkeypair -keystore $T/teste.jks -alias teste -keyalg RSA -keysize 3072 -validity 30 \
  -storepass teste123 -keypass teste123 -dname "CN=teste" 2>/dev/null
SENHA=teste123 bash android/montar-apk.sh $T/jogo saida $T/teste.jks $T/completo.apk > $OUT/montagem.txt 2>&1
ls -la $T/completo.apk >> $OUT/montagem.txt
adb shell getprop ro.build.version.release > $OUT/instalacao.txt
adb shell df /data >> $OUT/instalacao.txt
adb install -r $T/completo.apk >> $OUT/instalacao.txt 2>&1; echo "codigo=$?" >> $OUT/instalacao.txt
adb shell am start -W -n br.lagnarok.rosurvivors/.MainActivity >> $OUT/instalacao.txt 2>&1
sleep 20
adb exec-out screencap -p > $OUT/tela.png
adb shell dumpsys activity activities | grep -i "ResumedActivity" >> $OUT/instalacao.txt
adb logcat -d | grep -iE "PackageManager|PackageInstaller|INSTALL_FAILED|AndroidRuntime" | tail -60 > $OUT/logcat.txt
grep -q "^Success" $OUT/instalacao.txt
