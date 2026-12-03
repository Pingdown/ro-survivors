#!/bin/bash
# Teste no emulador (GitHub Actions): casca + o jogo deste repositorio (sem a pasta assets), abre o app,
# tira um print e guarda o log do WebView em saida/.
set -x
cd "$(dirname "$0")/.."
OUT=saida; T=obj-teste
rm -rf $T && mkdir -p $T/assets/www
cp -r index.html talents.html app-manifest.json favicon.ico sw.js admin estilos src vendor fonts splash app-icons $T/assets/www/
cp $OUT/casca.apk $T/teste.apk
(cd $T && zip -q -r teste.apk assets)
LD_LIBRARY_PATH=$OUT/lib64 $OUT/zipalign -f 4 $T/teste.apk $T/alinhado.apk
keytool -genkeypair -keystore $T/teste.jks -alias teste -keyalg RSA -keysize 2048 -validity 30 \
  -storepass teste123 -keypass teste123 -dname "CN=teste" 2>/dev/null
java -jar $OUT/apksigner.jar sign --ks $T/teste.jks --ks-pass pass:teste123 --out $T/assinado.apk $T/alinhado.apk
java -jar $OUT/apksigner.jar verify -v $T/assinado.apk | head -5 > $OUT/assinatura.txt
adb logcat -c
adb install -r $T/assinado.apk > $OUT/instalacao.txt 2>&1
adb shell am start -W -n br.lagnarok.rosurvivors/.MainActivity >> $OUT/instalacao.txt 2>&1
sleep 30
adb exec-out screencap -p > $OUT/tela.png
adb shell dumpsys activity activities | grep -i "mResumedActivity\|topResumedActivity" >> $OUT/instalacao.txt
adb logcat -d | grep -iE "chromium|AndroidRuntime|rosurvivors|WebView" | tail -300 > $OUT/logcat.txt
exit 0
