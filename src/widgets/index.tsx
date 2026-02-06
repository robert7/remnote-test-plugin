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

  // A command that opens the widget in a popup when executed
  // Ctrl-K to open command palette, then search "Open Pizza Popup"
  await plugin.app.registerCommand({
    id: 'pizza-command',
    name: 'Open Pizza Popup',
    action: async () => {
      console.log('Editor command executed');
      await plugin.widget.openPopup('sample_pizza_widget');
    },
  });

  // Command to open widget in a pane
  // TODO doesn;t work - not in a sidebar nor in a pane
  // await plugin.app.registerCommand({
  //   id: 'pizza-pane-command',
  //   name: 'Open Pizza Pane',
  //   action: async () => {
  //     await plugin.window.openWidgetInPane('sample_pizza_widget');
  //   },
  // });

  // Show a toast notification to the user.
  await plugin.app.toast("Pizza plugin activated!");

  // Register widget in both Popup and RightSidebar locations
  await plugin.app.registerWidget('sample_pizza_widget', WidgetLocation.Popup, {
    dimensions: { height: 'auto', width: '100%' },
  });

  // doesn't work - not in a sidebar nor in a pane
  // await plugin.app.registerWidget('sample_pizza_widget', WidgetLocation.RightSidebar, {
  //   dimensions: { height: 'auto', width: '100%' },
  //   widgetTabTitle: 'Pizza',
  //   widgetTabIcon: '🍕',
  // });
}

async function onDeactivate(plugin: ReactRNPlugin) {
  await plugin.app.unregisterWidget('sample_pizza_widget', WidgetLocation.Popup);
  await plugin.app.unregisterWidget('sample_pizza_widget', WidgetLocation.RightSidebar);
}

declareIndexPlugin(onActivate, onDeactivate);
