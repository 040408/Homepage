# Astro Image Optimization Guide

## Setup abgeschlossen ✅

Sharp ist installiert. Astro kann jetzt automatisch Bilder optimieren und zu WebP konvertieren.

---

## Verwendung

### **1. Bilder in `src/images/` ablegen**

```
src/
├── images/
│   ├── dr-kurbin.jpg          # Hero-Bild
│   ├── dr-dudek.jpg           # Dr. Dudek Profil
│   ├── praxis-außen.jpg       # Praxis-Foto
│   ├── behandlungsraum.jpg    # Innenansicht
│   └── team.jpg               # Team-Foto
```

### **2. Image Component importieren und verwenden**

#### **Beispiel: Hero Section (index.astro)**

```astro
---
import { Image } from 'astro:assets';
import drKurbinImage from '../images/dr-kurbin.jpg';
---

<Image
  src={drKurbinImage}
  alt="Urologe Wolfratshausen - Dr. med. Sandra Kurbin Fachärztin für Urologie"
  width={800}
  height={1000}
  format="webp"
  quality={85}
  class="w-full h-auto rounded-xl object-cover"
  loading="eager"
/>
```

#### **Beispiel: Dr. Dudek Box**

```astro
---
import { Image } from 'astro:assets';
import drDudekImage from '../images/dr-dudek.jpg';
---

<Image
  src={drDudekImage}
  alt="Dr. med. Carsten Dudek - Chefarzt Urologie Klinikum Starnberg"
  width={400}
  height={400}
  format="webp"
  quality={80}
  class="rounded-full w-full h-auto"
  loading="lazy"
/>
```

#### **Beispiel: Service-Bilder (lazy loading)**

```astro
---
import { Image } from 'astro:assets';
import emsellaImage from '../images/emsella-behandlung.jpg';
---

<Image
  src={emsellaImage}
  alt="EMSella Beckenboden-Therapie München"
  width={600}
  height={400}
  format="webp"
  quality={80}
  loading="lazy"
/>
```

---

## **Automatische Optimierungen**

Astro macht automatisch:
- ✅ **WebP-Konvertierung** mit JPEG/PNG Fallback
- ✅ **Responsive Größen** (srcset)
- ✅ **Lazy Loading** (außer wenn `loading="eager"`)
- ✅ **Kompression** (quality Parameter)
- ✅ **Aspect Ratio** automatisch berechnet
- ✅ **Cache-optimiert** (Build-Zeit)

---

## **Parameter-Referenz**

| Parameter | Beschreibung | Beispiel |
|-----------|--------------|----------|
| `src` | Importiertes Bild | `{drKurbinImage}` |
| `alt` | Alt-Text (SEO wichtig!) | `"Dr. med. Sandra Kurbin"` |
| `width` | Zielbreite in px | `800` |
| `height` | Zielhöhe in px | `1000` |
| `format` | Ausgabeformat | `"webp"` / `"avif"` / `"jpg"` |
| `quality` | Qualität 1-100 | `85` (Hero), `80` (normal) |
| `loading` | Lazy loading | `"lazy"` / `"eager"` |
| `class` | Tailwind Classes | `"rounded-xl"` |

---

## **Empfohlene Qualitätsstufen**

- **Hero-Bilder**: `quality={85}` + `format="webp"`
- **Portraits**: `quality={85}` + `format="webp"`
- **Service-Bilder**: `quality={80}` + `format="webp"`
- **Thumbnails**: `quality={75}` + `format="webp"`
- **Hintergrund**: `quality={70}` + `format="webp"`

---

## **Empfohlene Bild-Dimensionen**

### **Hero Section (Dr. Kurbin)**
- Original: 1600×2000px (hochauflösend)
- Display: 800×1000px (4:5 aspect ratio)
- Format: WebP, Quality 85
- Geschätzte Größe: 50-80 KB

### **Dr. Dudek Profil**
- Original: 800×800px
- Display: 400×400px (1:1 square)
- Format: WebP, Quality 80
- Geschätzte Größe: 20-30 KB

### **EMSella Box**
- Original: 1200×800px
- Display: 600×400px (3:2)
- Format: WebP, Quality 80
- Geschätzte Größe: 30-50 KB

---

## **Alternative: Public-Ordner (nicht optimiert)**

Für Bilder, die NICHT optimiert werden sollen (z.B. externe Links):

```html
<!-- Bleibt im public/ Ordner -->
<img src="/placeholder-doctor.jpg" alt="..." />
```

**Nicht empfohlen** für Produktions-Bilder!

---

## **Migration Checklist**

### **Phase 1: Hero Section**
- [ ] Dr. Kurbin Foto professionell fotografieren lassen
- [ ] Bild in `src/images/dr-kurbin.jpg` speichern
- [ ] Image Component in index.astro einbauen (Zeile ~560)
- [ ] `/placeholder-doctor.jpg` entfernen

### **Phase 2: Dr. Dudek Box**
- [ ] Dr. Dudek Profilfoto besorgen
- [ ] Bild in `src/images/dr-dudek.jpg` speichern
- [ ] Image Component einbauen (Zeile ~773)
- [ ] Platzhalter entfernen

### **Phase 3: Weitere Seiten**
- [ ] Praxis-Fotos (Außenansicht, Wartezimmer, Behandlungsräume)
- [ ] EMSella-Behandlung Fotos
- [ ] Team-Fotos (optional)
- [ ] Auf allen Seiten Image Component nutzen

---

## **Build & Preview**

Nach dem Hinzufügen von Bildern:

```bash
npm run build   # Bilder werden optimiert
npm run preview # Optimierte Version testen
```

**Entwicklung:**
```bash
npm run dev     # Bilder werden on-the-fly optimiert
```

---

## **Performance-Gewinn**

**Vorher (ohne Optimierung):**
- JPEG Hero Image: ~300 KB
- 4 Service-Bilder: ~800 KB
- **Total: ~1.1 MB**

**Nachher (mit WebP + Optimierung):**
- WebP Hero Image: ~60 KB (85% kleiner!)
- 4 WebP Service-Bilder: ~150 KB
- **Total: ~210 KB** (80% Ersparnis!)

---

## **SEO-Vorteile**

✅ Schnellere Ladezeiten = besseres Google Ranking
✅ Alt-Tags werden erzwungen (Accessibility)
✅ Responsive Images = bessere Mobile-Performance
✅ Lazy Loading = schnelleres First Contentful Paint

---

## **Troubleshooting**

### **Fehler: "Could not find the Sharp module"**
```bash
npm install sharp --save
```

### **Fehler: "Image not found"**
```astro
// Falscher Import
import image from './images/foto.jpg'  ❌

// Korrekter Import
import image from '../images/foto.jpg' ✅
```

### **Bild wird nicht angezeigt**
- Prüfen ob Bild in `src/images/` liegt (nicht `public/`)
- Prüfen ob Import-Path korrekt ist
- `npm run build` ausführen

---

## **Next Steps**

1. **Professionelle Fotos** erstellen lassen
2. Bilder in `src/images/` speichern
3. **index.astro** Hero Section updaten (siehe Beispiel oben)
4. **Dr. Dudek Box** updaten
5. Build testen: `npm run build && npm run preview`
6. Performance prüfen mit Lighthouse

---

**Ready to use!** 🚀

Sharp ist installiert, Astro kann jetzt automatisch Bilder zu WebP konvertieren und optimieren.
