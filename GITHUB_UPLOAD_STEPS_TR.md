# Compass Wars - GitHub'a Yükleme Adımları

## En kolay yöntem: GitHub Desktop

1. GitHub'da yeni repository oluştur:
   - Repository name: `compasswars`
   - README ekleme

2. GitHub Desktop indir:
   https://desktop.github.com

3. GitHub Desktop ile repository'yi bilgisayarına clone et.

4. Bu ZIP'i aç.

5. `CompassWars-GitHub-Ready` klasörünün içindeki tüm dosya ve klasörleri clone ettiğin repo klasörüne kopyala.

Repo kökünde şunlar görünmeli:

```text
.github
app
build.gradle
settings.gradle
codemagic.yaml
README.md
PLAY_STORE_LISTING_TR.md
```

6. GitHub Desktop'ta değişiklikleri göreceksin.

7. Summary alanına yaz:

```text
Add Compass Wars Android project
```

8. `Commit to main` de.

9. `Push origin` de.

## GitHub Actions ile derleme

1. GitHub repo sayfasına gir.
2. `Actions` sekmesine tıkla.
3. `Build Android APK and AAB` workflow'unu seç.
4. `Run workflow` de.
5. İş bitince `Artifacts` bölümünden APK/AAB indir.

## Codemagic ile derleme

1. https://codemagic.io adresine gir.
2. GitHub hesabınla bağlan.
3. Repository olarak `compasswars` seç.
4. Codemagic `codemagic.yaml` dosyasını otomatik görür.
5. `android-debug` workflow'unu çalıştır.
6. Artifacts bölümünden APK/AAB indir.

## Google Play notu

Google Play için debug AAB değil, imzalı release AAB gerekir.
Release için Android Studio veya Codemagic imzalama değişkenleri kullanılmalıdır.
