// CI : version et signature de l'APK (même clé que English Lab) dans le projet Android généré par Expo.
const fs = require("fs");
const p = "android/app/build.gradle";
let g = fs.readFileSync(p, "utf8");
const code = process.env.NX_VERSION_CODE || "1";
const name = process.env.NX_VERSION_NAME || "2.0.0";
g = g.replace(/versionCode \d+/, `versionCode ${code}`).replace(/versionName "[^"]*"/, `versionName "${name}"`);
if (process.env.NX_KEYSTORE) {
  g = g.replace(/signingConfigs \{/, `signingConfigs {
        release {
            storeFile file(System.getenv("NX_KEYSTORE"))
            storePassword System.getenv("NX_KS_PASS")
            keyAlias "englishlab"
            keyPassword System.getenv("NX_KS_PASS")
        }`);
  g = g.replace(/(release \{[^}]*?)signingConfig signingConfigs\.debug/s, "$1signingConfig signingConfigs.release");
}
fs.writeFileSync(p, g);
console.log(`build.gradle : versionCode ${code}, versionName ${name}, signature ${process.env.NX_KEYSTORE ? "release" : "debug"}`);
