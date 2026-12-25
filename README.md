# Parlak Teknoloji web sitesi

Yayındaki adres: https://parlakteknoloji.com

- Metin ve tasarım `build.py` içindedir. Değişiklikten sonra `python3 build.py` çalıştırılır.
- `docs/` klasörü yayınlanan sayfalardır, elle değiştirilmez. `main` dalına giren değişiklik GitHub Pages ile yayına çıkar.
- Taş görselleri `araclar/taslar` içindeki programla üretilir: `gcc -O3 -ffast-math -o tas tas.c -lm && python3 boya.py 760`.
