# Compass Wars Play Ready

Bu proje, Compass Wars v14b web oyununu Google Play'e hazırlanabilecek Android WebView uygulamasına dönüştürür.

## Eklenen iyileştirmeler
- Ana menü
- Yeni oyun / devam et
- Otomatik kayıt
- Ayarlar paneli
- İstatistik ve başarımlar altyapısı
- Tam ekran landscape Android deneyimi
- Web dosyaları uygulama içinde
- GitHub Actions ile APK + AAB derleme workflow'u

## APK/AAB derleme
### Android Studio
1. Android Studio ile klasörü aç.
2. Build > Build Bundle(s) / APK(s) > Build APK(s)
3. Google Play için Build > Generate Signed Bundle / APK > Android App Bundle

### GitHub Actions
1. Projeyi GitHub'a yükle.
2. Actions > Build Android APK and AAB > Run workflow
3. Artifacts içinden APK/AAB indir.

## Google Play için
Play Console'a debug AAB yüklenmez. Release için signed AAB üretmen gerekir.
