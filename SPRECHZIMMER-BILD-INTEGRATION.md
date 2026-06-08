# Sprechzimmer-Bild Integration

## ✅ Neue Sektion wurde erstellt!

Eine neue "Unsere Praxis" Sektion wurde auf der Landing Page (index.astro) hinzugefügt - zwischen "Unsere fachlichen Schwerpunkte" und "Dr. Dudek Kooperationspartner".

---

## 📸 So integrieren Sie das Sprechzimmer-Bild

### **Schritt 1: Bild speichern**

Speichern Sie Ihr Sprechzimmer-Foto unter:
```
src/images/sprechzimmer.jpg
```

**Empfohlene Bildgröße:**
- Original: Mindestens 1600×1000px (16:10 ratio)
- Ausgabe: 800×500px (automatisch durch Astro)
- Format: JPEG oder PNG (wird zu WebP konvertiert)

---

### **Schritt 2: Import hinzufügen**

Öffnen Sie `src/pages/index.astro` und fügen Sie im Frontmatter (ganz oben) hinzu:

```astro
---
// Main landing page for Urologie Wolfratshausen

// Image Optimization imports
import { Image } from 'astro:assets';
import sprechzimmerImage from '../images/sprechzimmer.jpg';
---
```

---

### **Schritt 3: Platzhalter ersetzen**

In der neuen "Unsere Praxis" Sektion (ca. Zeile 755-825):

**Entfernen Sie:**
```html
<img
  src="/placeholder-office.jpg"
  alt="Moderne urologische Praxis in Wolfratshausen - Sprechzimmer"
  class="w-full h-auto object-cover"
  style="aspect-ratio: 16/10;"
/>
```

**Ersetzen durch:**
```astro
<Image
  src={sprechzimmerImage}
  alt="Moderne urologische Praxis in Wolfratshausen - Sprechzimmer mit modernster Ausstattung"
  width={800}
  height={500}
  format="webp"
  quality={85}
  class="rounded-2xl shadow-2xl w-full h-auto"
  loading="lazy"
/>
```

---

## 🎨 Was die neue Sektion zeigt

**Design:**
- Gradient-Hintergrund (blau nach weiß)
- Zweispaltig: Bild links, Text rechts
- Responsive: Stapelt sich auf Mobile

**Content:**
- Überschrift: "Moderne Praxis mit persönlicher Atmosphäre"
- 3 Features mit Check-Icons:
  - ✓ Modernste Ausstattung
  - ✓ Diskrete Beratung
  - ✓ Barrierefrei
- CTA-Link: "Mehr über unsere Praxis erfahren" → /die-praxis

---

## 🖼️ Bildoptimierung Details

**Ihr hochgeladenes Bild zeigt:**
- ✅ Moderne, helle Praxisräume
- ✅ Professionelle Ausstattung (Computer, Schreibtisch)
- ✅ Angenehme Atmosphäre (Pflanzen, natürliches Licht)
- ✅ Sauber und ordentlich

**Astro wird automatisch:**
- Bild zu WebP konvertieren (~80% kleiner)
- Responsive Größen generieren
- Lazy Loading aktivieren
- JPEG Fallback bereitstellen

**Geschätzte Dateigröße:**
- Original JPEG: ~800 KB
- Optimiert WebP: ~60-80 KB (90% Ersparnis!)

---

## 📍 Position auf der Landing Page

```
Hero Section (Dr. Kurbin)
    ↓
Three Column Section (Leitmotiv, Leistungsangebot, SMS-Kontakt)
    ↓
Unsere fachlichen Schwerpunkte (4 Boxen)
    ↓
🆕 UNSERE PRAXIS (Sprechzimmer-Bild) ← NEU!
    ↓
Dr. Dudek Kooperationspartner
    ↓
EMSella Section
```

---

## ✅ Testing Checklist

Nach der Integration:

- [ ] `npm run dev` - Entwicklungsserver starten
- [ ] Bild wird korrekt angezeigt
- [ ] Responsive Design prüfen (Mobile/Desktop)
- [ ] `npm run build` - Production Build testen
- [ ] `npm run preview` - Optimierte Version prüfen
- [ ] Lighthouse Performance-Score checken (sollte 90+)

---

## 🎯 SEO-Optimierung

**Alt-Text ist wichtig!**

```
alt="Moderne urologische Praxis in Wolfratshausen - Sprechzimmer mit modernster Ausstattung"
```

Enthält:
- ✅ Praxistyp (urologische Praxis)
- ✅ Ort (Wolfratshausen)
- ✅ Was zu sehen ist (Sprechzimmer)
- ✅ USP (modernste Ausstattung)

---

## 🔄 Alternative Platzierung

Falls Sie das Bild woanders verwenden möchten:

**Option B: "Die Praxis" Seite**
```astro
// In src/pages/die-praxis.astro
<Image
  src={sprechzimmerImage}
  alt="..."
  width={1200}
  height={750}
  format="webp"
  quality={85}
/>
```

**Option C: Hero Section Alternative**
```astro
// Ersetze Dr. Kurbin Platzhalter
<Image
  src={sprechzimmerImage}
  alt="..."
  width={800}
  height={1000}
  format="webp"
  quality={85}
/>
```

---

## 📞 Nächste Schritte

1. ✅ Neue Sektion wurde erstellt (fertig!)
2. ⏳ Speichern Sie Ihr Bild in `src/images/sprechzimmer.jpg`
3. ⏳ Fügen Sie den Import hinzu (siehe Schritt 2)
4. ⏳ Ersetzen Sie den Platzhalter (siehe Schritt 3)
5. ⏳ Testen Sie mit `npm run dev`

---

**Fertig!** Das Sprechzimmer-Bild wird dann automatisch optimiert und mit WebP auf Ihrer Landing Page angezeigt. 🚀
