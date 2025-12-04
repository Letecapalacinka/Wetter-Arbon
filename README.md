# Wetter Arbon

Eine moderne Wetteranwendung für Arbon, gebaut mit React, TypeScript, Vite und Tailwind CSS.

## 🚀 Technologien

- **React 19** - UI-Bibliothek
- **TypeScript** - Typsicheres JavaScript
- **Vite** - Schneller Build-Tool und Dev-Server
- **Tailwind CSS** - Utility-First CSS Framework
- **ESLint** - Code-Qualität und Konsistenz

## 📁 Projektstruktur

```
src/
├── components/       # Wiederverwendbare React-Komponenten
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── WeatherCard.tsx
│   └── index.ts
├── pages/           # Seitenkomponenten
│   ├── HomePage.tsx
│   ├── AboutPage.tsx
│   └── index.ts
├── controllers/     # Business-Logik und Datenmanagement
│   ├── WeatherController.ts
│   └── index.ts
├── utils/           # Hilfsfunktionen
│   ├── formatDate.ts
│   ├── weatherHelpers.ts
│   └── index.ts
├── img/             # Bilder und Assets
│   └── README.md
├── App.tsx          # Hauptkomponente
├── main.tsx         # Einstiegspunkt
└── index.css        # Globale Styles (Tailwind)
```

## 🛠️ Installation

```bash
# Abhängigkeiten installieren
npm install

# Entwicklungsserver starten
npm run dev

# Build für Produktion
npm run build

# Vorschau der Production-Build
npm preview

# Linting
npm run lint
```

## 📦 Verfügbare Scripts

- `npm run dev` - Startet den Entwicklungsserver auf http://localhost:5173
- `npm run build` - Erstellt eine optimierte Production-Build
- `npm run preview` - Vorschau der Production-Build
- `npm run lint` - Führt ESLint aus

## 🎨 Tailwind CSS

Das Projekt nutzt Tailwind CSS für das Styling. Die Konfiguration befindet sich in `tailwind.config.js`.

### Beispiel-Verwendung:

```tsx
<div className="bg-blue-600 text-white p-4 rounded-lg shadow-md">
  <h1 className="text-3xl font-bold">Wetter Arbon</h1>
</div>
```

## 🏗️ Entwicklung

### Neue Komponente hinzufügen:

1. Erstelle eine neue Datei in `src/components/`
2. Exportiere die Komponente in `src/components/index.ts`
3. Importiere und verwende sie in deinen Pages

### Neue Seite hinzufügen:

1. Erstelle eine neue Datei in `src/pages/`
2. Exportiere die Seite in `src/pages/index.ts`
3. Integriere sie in `App.tsx`

### Utility-Funktionen hinzufügen:

1. Erstelle eine neue Datei in `src/utils/`
2. Exportiere die Funktionen in `src/utils/index.ts`

## 📝 TypeScript

Das Projekt ist vollständig in TypeScript geschrieben. Typ-Definitionen befinden sich in:

- `tsconfig.json` - Haupt-TypeScript-Konfiguration
- `tsconfig.app.json` - App-spezifische Konfiguration
- `tsconfig.node.json` - Node-spezifische Konfiguration

## 🤝 Beitragen

Contributions sind willkommen! Bitte erstelle einen Pull Request oder öffne ein Issue.

## 📄 Lizenz

Dieses Projekt ist für Wetter Arbon entwickelt.
