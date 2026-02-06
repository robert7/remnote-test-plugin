# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

RemNote plugin built with React and TypeScript. Based on
[remnote-plugin-template-react](https://github.com/remnoteio/remnote-plugin-template-react). See [Quick Start
Guide](https://plugins.remnote.com/getting-started/quick_start_guide).

## Development Commands

```bash
# Start development server (webpack-dev-server on port 8080)
npm run dev

# Type checking
npm run check-types

# Build production plugin (validates, builds, creates PluginZip.zip)
npm run build
```

## Architecture

### Plugin Entry Point

`src/widgets/index.tsx` - Main plugin definition using `declareIndexPlugin`:

- `onActivate`: Registers settings, commands, and widgets
- `onDeactivate`: Cleanup hook
- Uses `@remnote/plugin-sdk` for all RemNote API interactions

### Widget System

Widgets are React components in `src/widgets/`:

- Each `.tsx` file is automatically bundled by webpack (see webpack.config.js:22-31)
- Each widget generates two bundles: normal and `-sandbox` suffix
- Widgets use `renderWidget()` to mount React components
- Access plugin API via `usePlugin()` hook
- Track settings reactively with `useTracker()`

Widget registration pattern:
```typescript
// In index.tsx
await plugin.app.registerWidget('widget-name', WidgetLocation.Popup, {
  dimensions: { height: 'auto', width: '100%' }
});

// In widget-name.tsx
export const WidgetComponent = () => { /* ... */ };
renderWidget(WidgetComponent);
```

### Settings System

Settings registered in `onActivate`:

- `registerStringSetting()` - text input
- `registerBooleanSetting()` - checkbox
- `registerNumberSetting()` - number input

Access settings in widgets: `plugin.settings.getSetting<T>(id)`

### Commands

Commands registered via `plugin.app.registerCommand()`:

- Execute actions like opening widgets with `plugin.widget.openPopup()`
- Available in RemNote command palette

### Build System

- Webpack dev server with HMR and React Fast Refresh
- Tailwind CSS + PostCSS processing
- esbuild-loader for fast TypeScript compilation
- Production build includes manifest validation via `remnote-plugin validate`

### Plugin Configuration

`public/manifest.json` - RemNote plugin manifest:

- Plugin metadata (name, author, version)
- Required scopes and permissions
- Mobile support flag
- Must be valid for plugin to load
