#!/bin/zsh
# Builds the phone app (no Gradle) and installs it if a phone is connected with USB debugging.
# The default address (this Mac's Wi-Fi IP + the private key) is baked in at build time into build/,
# which is not committed. Usage: ./build.sh            (build + install)
set -e
cd "${0:A:h}"
SDK=${ANDROID_HOME:-$HOME/Library/Android/sdk}
BT=$(ls -d $SDK/build-tools/* | sort -V | tail -1)
JAR=$(ls -d $SDK/platforms/android-3[5-9]*/android.jar | sort -V | head -1)
JAVA_HOME=${JAVA_HOME:-"/Applications/Android Studio.app/Contents/jbr/Contents/Home"}
KEY=$(cat ../site/data/lan-key 2>/dev/null || true)
[[ -z $KEY ]] && { echo "Start the site once (./start.command) so it makes its key."; exit 1 }
IP=$(ipconfig getifaddr en0 || ipconfig getifaddr en1)
URL="http://$IP:${PORT:-5174}/?k=$KEY"
rm -rf build && mkdir -p build/gen/com/bhaskar/maths3 build/classes build/res
cat > build/gen/com/bhaskar/maths3/BuildInfo.java <<J
package com.bhaskar.maths3;
final class BuildInfo { static final String DEFAULT_URL = "$URL"; }
J
$BT/aapt2 compile --dir src/main/res -o build/res/res.zip
$BT/aapt2 link -I $JAR --manifest src/main/AndroidManifest.xml -o build/base.apk --java build/gen build/res/res.zip --min-sdk-version 26 --target-sdk-version 35
"$JAVA_HOME/bin/javac" -nowarn -Xlint:-options --release 11 -cp $JAR -d build/classes $(find src/main/java build/gen -name '*.java') 2>&1 | grep -v "^Note:" || true
[[ -f build/classes/com/bhaskar/maths3/MainActivity.class ]] || { echo "javac failed"; exit 1 }
JAVA_HOME="$JAVA_HOME" PATH="$JAVA_HOME/bin:$PATH" $BT/d8 --lib $JAR --min-api 26 --output build $(find build/classes -name '*.class')
cp build/base.apk build/unsigned.apk && (cd build && zip -q unsigned.apk classes.dex)
$BT/zipalign -f 4 build/unsigned.apk build/aligned.apk
JAVA_HOME="$JAVA_HOME" PATH="$JAVA_HOME/bin:$PATH" $BT/apksigner sign --ks ~/.android/debug.keystore --ks-pass pass:android --key-pass pass:android --out build/maths3.apk build/aligned.apk
echo "Built build/maths3.apk (opens http://$IP:${PORT:-5174})"
# the same phone can be listed twice (USB/mDNS and IP); use the first one
[[ -z $ANDROID_SERIAL ]] && export ANDROID_SERIAL=$(adb devices | awk 'NR>1 && $2=="device" {print $1; exit}')
if [[ -n $ANDROID_SERIAL ]]; then adb install -r build/maths3.apk && adb shell am start -n com.bhaskar.maths3/.MainActivity >/dev/null && echo "Installed and opened on $(adb shell getprop ro.product.model)"
else echo "No phone connected: turn on USB debugging and plug it in, then run ./build.sh again."; fi
