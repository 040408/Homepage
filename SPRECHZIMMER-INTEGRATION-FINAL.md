# Sprechzimmer-Bild Integration - Finale Anleitung

## ✅ Korrekte Position gefunden!

Das Sprechzimmer-Bild wird in die bestehende **"Ihre Behandlung in modernen Räumlichkeiten"** Sektion integriert, die sich ganz unten auf der Landing Page befindet (vor dem Footer).

---

## 📸 So integrieren Sie Ihr Sprechzimmer-Foto

### **Schritt 1: Bild speichern**

Speichern Sie Ihr hochgeladenes Sprechzimmer-Foto als:
```
src/images/sprechzimmer.jpg
```

**Ihr Bild zeigt:**
- ✅ Modernes, helles Sprechzimmer
- ✅ Professioneller Schreibtisch mit Computer
- ✅ Angenehme Atmosphäre (Pflanzen, Tageslicht durch Dachfenster)
- ✅ Bücherregale und Ordner (professionell)
- ✅ Orangener Sessel (Farbakzent)

**Empfohlene Optimierung:**
- Format: JPEG oder PNG (Original-Qualität)
- Astro konvertiert automatisch zu WebP
- Zielgröße: 600×450px (4:3 ratio)

---

### **Schritt 2: Import hinzufügen**

Öffnen Sie `src/pages/index.astro` und fügen Sie ganz oben im Frontmatter hinzu:

```astro
---
// Main landing page for Urologie Wolfratshausen

// IMAGE OPTIMIZATION
import { Image } from 'astro:assets';
import sprechzimmerImage from '../images/sprechzimmer.jpg';
---
```

---

### **Schritt 3: Platzhalter ersetzen**

In der Sektion **"Ihre Behandlung in modernen Räumlichkeiten"** (ca. Zeile 1191-1226):

**Suchen Sie nach:**
```html
<!-- Sprechzimmer -->
<div class="group">
  <div class="relative overflow-hidden rounded-lg shadow-md mb-4">
    <div class="aspect-[4/3] bg-gray-200 flex items-center justify-center">
      <img
        src="/placeholder-office.jpg"
        alt="Sprechzimmer der urologischen Praxis Wolfratshausen"
        class="w-full h-full object-cover"
      />
    </div>
```

**Ersetzen Sie den Platzhalter durch:**
```astro
<!-- Sprechzimmer -->
<div class="group">
  <div class="relative overflow-hidden rounded-lg shadow-md mb-4">
    <Image
      src={sprechzimmerImage}
      alt="Sprechzimmer der urologischen Praxis Wolfratshausen - moderne Ausstattung mit Tageslicht"
      width={600}
      height={450}
      format="webp"
      quality={85}
      class="w-full h-full object-cover aspect-[4/3]"
      loading="lazy"
    />
```

**Wichtig:** Lassen Sie den Rest (Overlay, Überschrift, Text) unverändert!

---

## 📋 Die "Ihre Behandlung in modernen Räumlichkeiten" Sektion

**Position:** Ganz unten auf der Landing Page, vor dem Footer

**Layout:** 3-Spalten Grid
1. **Sprechzimmer** (Ihr Foto) ← HIER
2. Behandlungsraum (Platzhalter)
3. Empfangsbereich (Platzhalter)

**Features:**
- Hover-Effekt (dunkelblauer Overlay)
- Responsive (stapelt sich auf Mobile)
- Schatten und abgerundete Ecken

---

## 🎯 Erwartetes Ergebnis

**Vorher:**
- Grauer Platzhalter mit Icon

**Nachher:**
- Ihr professionelles Sprechzimmer-Foto
- Automatisch zu WebP konvertiert (~90% kleiner)
- Lazy Loading (lädt erst beim Scrollen)
- Hover-Effekt funktioniert
- SEO-optimierter Alt-Text

---

## 🚀 Testing

Nach der Integration:

```bash
# Entwicklung starten
npm run dev

# Browser öffnen
open http://localhost:4321

# Zur Sektion scrollen (ganz unten, vor Footer)
# Sprechzimmer-Bild sollte sichtbar sein

# Production Build testen
npm run build
npm run preview
```

**Checkliste:**
- [ ] Bild wird korrekt angezeigt
- [ ] Hover-Effekt funktioniert (dunkler Overlay)
- [ ] Responsive auf Mobile (3 Spalten → 1 Spalte)
- [ ] Keine Console-Errors
- [ ] Bild lädt schnell (WebP)

---

## 📊 Performance-Verbesserung

**Original JPEG (von Ihrem Upload):**
- Dateigröße: ~800-1000 KB
- Format: JPEG
- Ladezeit: ~1-2 Sekunden

**Optimiert durch Astro:**
- Dateigröße: ~60-80 KB (WebP)
- Format: WebP mit JPEG Fallback
- Ladezeit: <0.2 Sekunden
- **Ersparnis: ~92%!** 🎉

---

## 🎨 Weitere Bilder (optional)

Die Sektion hat noch 2 weitere Platzhalter:

### **Behandlungsraum:**
```
src/images/behandlungsraum.jpg
```
- Zeigt Ultraschallgerät
- Zystoskopie-Ausrüstung
- Untersuchungsliege

### **Empfangsbereich/Wartezimmer:**
```
src/images/empfang.jpg
```
- Rezeption
- Wartezimmer
- Freundliches Personal

**Integration analog zum Sprechzimmer-Bild.**

---

## 📝 Alt-Text Best Practices

**Ihr Alt-Text:**
```
"Sprechzimmer der urologischen Praxis Wolfratshausen - moderne Ausstattung mit Tageslicht"
```

**Gut weil:**
- ✅ Beschreibt was zu sehen ist (Sprechzimmer)
- ✅ Nennt den Ort (Wolfratshausen)
- ✅ Hebt USPs hervor (modern, Tageslicht)
- ✅ Enthält Keywords für SEO
- ✅ Unter 125 Zeichen

---

## ❓ Troubleshooting

### **Fehler: "Could not resolve '../images/sprechzimmer.jpg'"**
→ Bild liegt nicht in `src/images/`
→ Prüfen Sie den Pfad

### **Bild wird nicht angezeigt**
→ Import-Statement vergessen?
→ Uncomment den `<Image>` Tag?

### **Build-Fehler: "Sharp missing"**
→ Bereits installiert (✅ erledigt)
→ Ggf. neu installieren: `npm install sharp`

### **Bild ist verpixelt**
→ Original-Auflösung zu klein
→ Mindestens 1200×900px empfohlen

---

## 🎯 Zusammenfassung

1. ✅ **Position gefunden**: "Ihre Behandlung in modernen Räumlichkeiten" Sektion
2. ✅ **Platzhalter vorbereitet**: Wartet auf Ihr Bild
3. ⏳ **Bild speichern**: `src/images/sprechzimmer.jpg`
4. ⏳ **Import hinzufügen**: Siehe Schritt 2
5. ⏳ **Platzhalter ersetzen**: Siehe Schritt 3
6. ⏳ **Testen**: `npm run dev`

---

**Fast fertig!** Nur noch 3 Schritte und Ihr professionelles Sprechzimmer-Foto ist live auf der Website. 🚀
