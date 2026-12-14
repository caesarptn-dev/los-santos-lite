# Signs every build with the same key and bumps versionCode, so a new APK installs over the old one.
import re,sys
vc=sys.argv[1] if len(sys.argv)>1 else '1'
p='android/app/build.gradle';s=open(p).read()
s=re.sub(r'versionCode\s+\d+','versionCode '+vc,s)
s=re.sub(r'versionName\s+"[^"]*"','versionName "1.'+vc+'"',s)
sign='''    signingConfigs {
        release {
            storeFile file("../../gta888.keystore")
            storePassword "gta888pass"
            keyAlias "gta888"
            keyPassword "gta888pass"
        }
    }
'''
if 'signingConfigs' not in s:s=s.replace('android {\n','android {\n'+sign,1)
s=re.sub(r'(buildTypes\s*\{\s*release\s*\{)',r'\1\n            signingConfig signingConfigs.release',s,1)
open(p,'w').write(s);print('patched',p,'versionCode',vc)
