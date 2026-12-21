# Sample AGENTS.md file

## Dev environment tips

- The build process follows the JupyterLab extension template for packaging a prebuilt extension, using `jupyter-builder` (Rspack). Conda has been added to support complex dependencies like GDAL.
- Run `conda info` to check the active environment
- Run `conda activate osml-jupyterlab-ext-dev` to switch to the dev environment if needed.
- Run `conda env create -f conda/osml-jupyterlab-ext-dev-environment.yml` to set up the dev environment.
- Run `conda env create -f conda/osml-kernel-environment.yml` for the separate kernel environment
- Always run `jlpm install && jlpm build` after a new environment setup
- Run `pip install -e ".[dev]" && jupyter-builder develop . --overwrite` to link the extension into the dev JupyterLab
- `.copier-answers.yml` records the extension template version; resync with `copier update` (see CONTRIBUTING.md)

## Build and test instructions

- Run `jlpm build` to build the extension (development mode); `jlpm build:prod` for a production build
- Run `python -m build` to build the distributable wheel and sdist into `dist/`
- Run `jlpm test` for frontend tests (`jlpm test:typescript` skips the TypeScript compile step)
- Run `jlpm test:python` for backend kernel tests
- Run `jlpm run lint:check` to check style; `jlpm run lint` fixes what it can automatically. Others will require intervention.
- Run the Playwright integration tests from `ui-tests/` (see `ui-tests/README.md`)
- The kernel wheel bundling happens automatically during build but can be run manually with `python scripts/bundle-kernel.py`
- Never hand-edit `yarn.lock`; after `jlpm install`, `git diff --exit-code yarn.lock` should be clean unless dependencies changed

## Technology Stack

### Frontend Technologies

- **TypeScript**: Primary language for extension development
- **JupyterLab 4.0+**: Extension platform and framework
  - https://jupyterlab.readthedocs.io/en/4.4.x/extension/extension_dev.html#
- **Deck.gl**: GPU-powered high powered data visualization framework
  - https://github.com/visgl/deck.gl/tree/master/docs/api-reference
- **Lumino**: Widget framework underlying JupyterLab (signals, messaging, widgets)
  - https://lumino.readthedocs.io/en/latest/api/index.html

### Backend Technologies

- **Python 3.12**: Backend processing language
- **GDAL 3.8.5**: Geospatial Data Abstraction Library for raster processing
  - https://gdal.org/en/stable/api/python/index.html
- **Proj 9.4.1**: Cartographic projections library
- **OSML Imagery Toolkit**: Core satellite imagery processing capabilities
  - https://awslabs.github.io/osml-imagery-toolkit/
- **Jupyter Kernel**: Python execution environment with comm channel support
