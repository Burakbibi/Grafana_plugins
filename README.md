# Grafana Plugins Submission (Data Source + Panel)

Bu repo, **Grafana Data Source plugin** + **Grafana Panel plugin** içeren ders ödevi teslim paketidir.  
Grafana üzerinde her iki plugin çalışır ve arayüzde **“Developed by Burak”** ibaresi görünür.

## İçerik

Bu repoda iki plugin klasörü bulunur:

- `burak-burak-datasource/`  
  - Data Source plugin (Mock JSON verisini okuyup Grafana’ya time series/table olarak döner)
- `panelplugindevelopedbyburak-burakpanelplugin-panel/`  
  - Panel plugin (Grafana dashboard/panel tarafında görsel bileşen)

## Gereksinimler

- Docker
- Node.js + npm
- (Tercihen) WSL Ubuntu ortamı

## Kurulum

```bash
cd ~/grafana-plugins
```

### 1) Data Source plugin build/dev

```bash
cd burak-burak-datasource
npm install
npm run dev
```

### 2) Panel plugin build/dev

```bash
cd ~/grafana-plugins/panelplugindevelopedbyburak-burakpanelplugin-panel
npm install
npm run dev
```

> Not: `npm run dev` webpack watch çalıştırır. Kod değişiklikleri otomatik build’e yansır.

## Grafana’yı Docker ile Çalıştırma (2 plugin mount)

Aşağıdaki komut ile Grafana development modda başlar ve iki plugin de mount edilir:

```bash
docker rm -f burak_grafana 2>/dev/null

docker run -d --name burak_grafana \
  -p 3000:3000 \
  -e GF_DEFAULT_APP_MODE=development \
  -e GF_PLUGINS_ALLOW_LOADING_UNSIGNED_PLUGINS=burakdatasource,panelplugindevelopedbyburak-burakpanelplugin-panel \
  -v ~/grafana-plugins/burak-burak-datasource/dist:/var/lib/grafana/plugins/burakdatasource \
  -v ~/grafana-plugins/panelplugindevelopedbyburak-burakpanelplugin-panel/dist:/var/lib/grafana/plugins/panelplugindevelopedbyburak-burakpanelplugin-panel \
  grafana/grafana-oss
```

Ardından tarayıcıdan aç:
- http://localhost:3000  
Default giriş: `admin / admin`

## Kullanım

### Data Source
1. Grafana → **Connections → Data sources**
2. `burak-burak-datasource` seç
3. **Save & test** → “Success! Mock JSON loaded.” mesajı görünmeli
4. Explore veya Dashboard panelinde query çalıştır

### Panel Plugin
1. Dashboard → Add visualization
2. Panel listesinde plugin adını seç
3. Panel üzerinde “Developed by Burak İbicioğlu” görünmelidir

## Mock Veri

Mock JSON dosyası (örnek):
- `burak-burak-datasource/src/mock/iot.json`

Bu dosyadaki `deviceId`, `ts`, `distanceCm`, `batteryV` alanları üzerinden görselleştirme yapılır.

## Teslim Notları (CATS)

- Git repo linki (Bonus)
- Plugin klasörleri (source code, plugin.json, build script)
- Grafana üzerinde çalıştığını ve adımı gösteren ekran görüntüsü
- Demo video


