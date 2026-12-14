# Dijalankan oleh workflow setelah "npx cap add android":
# menambah izin Bluetooth dan menaikkan minSdkVersion (dibutuhkan SDK printer).
import re

p = 'android/app/src/main/AndroidManifest.xml'
s = open(p, encoding='utf-8').read()
perms = [
    '<uses-permission android:name="android.permission.BLUETOOTH" android:maxSdkVersion="30" />',
    '<uses-permission android:name="android.permission.BLUETOOTH_ADMIN" android:maxSdkVersion="30" />',
    '<uses-permission android:name="android.permission.BLUETOOTH_CONNECT" />',
    '<uses-permission android:name="android.permission.BLUETOOTH_SCAN" />',
    '<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />',
]
add = ''.join('\n    ' + x for x in perms if x.split('"')[1] not in s)
s = s.replace('</manifest>', add + '\n</manifest>')
open(p, 'w', encoding='utf-8').write(s)

v = 'android/variables.gradle'
t = open(v, encoding='utf-8').read()
t = re.sub(r'minSdkVersion\s*=\s*\d+', 'minSdkVersion = 26', t)
open(v, 'w', encoding='utf-8').write(t)
print('Izin Bluetooth dan minSdk 26 diterapkan')
