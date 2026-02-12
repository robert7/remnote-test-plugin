import { declareIndexPlugin, type ReactRNPlugin, WidgetLocation } from '@remnote/plugin-sdk';
import '../style.css';
import '../index.css'; // import <widget-name>.css

async function onActivate(plugin: ReactRNPlugin) {
  // Register settings
  await plugin.settings.registerStringSetting({
    id: 'name',
    title: 'What is your Name?',
    defaultValue: 'Bob',
  });

  await plugin.settings.registerBooleanSetting({
    id: 'pizza',
    title: 'Do you like pizza?',
    defaultValue: true,
  });

  await plugin.settings.registerNumberSetting({
    id: 'favorite-number',
    title: 'What is your favorite number?',
    defaultValue: 42,
  });

  // Show a toast notification to the user.
  await plugin.app.toast("Pizza plugin activated!");

  // Register widget in right sidebar with image URL icon (emoji doesn't work)
  await plugin.app.registerWidget('sample_pizza_widget', WidgetLocation.RightSidebar, {
    dimensions: { height: '100%', width: '100%' },
    widgetTabIcon: 'https://i.imgur.com/MLaBDJw.png', // History plugin's proven icon
  });
}

async function onDeactivate(plugin: ReactRNPlugin) {
  await plugin.app.unregisterWidget('sample_pizza_widget', WidgetLocation.RightSidebar);
}

declareIndexPlugin(onActivate, onDeactivate);
