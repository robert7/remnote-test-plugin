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

  // A command that inserts text into the editor if focused.
  await plugin.app.registerCommand({
    id: 'pizza-command',
    name: 'Pizza Command',
    action: async () => {
      console.log('Editor command executed');
      await plugin.widget.openPopup('sample_pizza_widget');
    },
  });

  // Command to open widget in right sidebar
  await plugin.app.registerCommand({
    id: 'pizza-sidebar-command',
    name: 'Open Pizza in Sidebar',
    action: async () => {
      await plugin.window.openWidgetInRightSidebar('sample_pizza_widget');
    },
  });

  // Show a toast notification to the user.
  await plugin.app.toast("I'm a toast!");

  // Register widget in both Popup and RightSidebar locations
  await plugin.app.registerWidget('sample_pizza_widget', WidgetLocation.Popup, {
    dimensions: { height: 'auto', width: '100%' },
  });

  await plugin.app.registerWidget('sample_pizza_widget', WidgetLocation.RightSidebar, {
    dimensions: { height: 'auto', width: '100%' },
    widgetTabTitle: 'Pizza',
    widgetTabIcon: '🍕',
  });
}

async function onDeactivate(plugin: ReactRNPlugin) {
  await plugin.app.unregisterWidget('sample_pizza_widget', WidgetLocation.Popup);
  await plugin.app.unregisterWidget('sample_pizza_widget', WidgetLocation.RightSidebar);
}

declareIndexPlugin(onActivate, onDeactivate);
