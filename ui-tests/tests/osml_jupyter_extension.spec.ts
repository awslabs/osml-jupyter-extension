import { expect, test } from '@jupyterlab/galata';

const PLUGIN_ID = 'osml-jupyter-extension:plugin';

const COMMANDS: Record<string, string> = {
  'osml-jupyter-extension:openWithViewer': 'OversightML: Open',
  'osml-jupyter-extension:addLayer': 'OversightML: Add Layer',
  'osml-jupyter-extension:buildPyramid': 'OversightML: Build Pyramid'
};

test('should activate the plugin', async ({ page }) => {
  const activated = await page.evaluate(
    id => window.jupyterapp.isPluginActivated(id),
    PLUGIN_ID
  );

  expect(activated).toBe(true);
});

test('should register the OversightML commands', async ({ page }) => {
  const labels = await page.evaluate(
    ids =>
      Object.fromEntries(
        ids.map(id => [
          id,
          window.jupyterapp.commands.hasCommand(id)
            ? window.jupyterapp.commands.label(id)
            : null
        ])
      ),
    Object.keys(COMMANDS)
  );

  expect(labels).toEqual(COMMANDS);
});
