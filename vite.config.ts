import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import { defineConfig, type Plugin } from 'vite';
import { readdir, readFile } from 'node:fs/promises';
import { relative, resolve, sep } from 'node:path';

const port = Number(process.env.PORT) || 10000;

function assetServiceWorkerPlugin(): Plugin {
  const projectRoot = import.meta.dirname;

  async function createServiceWorker() {
    const publicDirectory = resolve(projectRoot, 'public');
    const assetsDirectory = resolve(publicDirectory, 'assets');
    const assetPaths: string[] = [];

    async function collectAssets(directory: string) {
      const entries = await readdir(directory, { withFileTypes: true });

      for (const entry of entries) {
        if (entry.name.startsWith('.')) continue;

        const entryPath = resolve(directory, entry.name);
        if (entry.isDirectory()) {
          await collectAssets(entryPath);
        } else if (entry.isFile()) {
          const publicPath = relative(publicDirectory, entryPath)
            .split(sep)
            .join('/');
          assetPaths.push(`/${publicPath}`);
        }
      }
    }

    await collectAssets(assetsDirectory);
    assetPaths.sort();

    const template = await readFile(resolve(projectRoot, 'src/sw.js'), 'utf8');
    return template.replace('__PRECACHE_ASSETS__', JSON.stringify(assetPaths));
  }

  return {
    name: 'asset-service-worker',
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        if (request.url?.split('?')[0] !== '/sw.js') {
          next();
          return;
        }

        try {
          response.setHeader('Content-Type', 'text/javascript');
          response.end(await createServiceWorker());
        } catch (error) {
          next(error);
        }
      });
    },
    async generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'sw.js',
        source: await createServiceWorker(),
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const isLocalDevelopment =
    command === 'serve' &&
    mode === 'development' &&
    process.env.NODE_ENV !== 'production';

  return {
    ...(isLocalDevelopment ? { devtools: { apply: 'serve' as const } } : {}),
    server: {
      allowedHosts: ['mattdeanmiller-iftj.onrender.com', 'mattdeanmiller.com'],
      host: '0.0.0.0',
      port,
    },
    preview: {
      host: '0.0.0.0',
      port,
    },
    plugins: [
      react(),
      babel({ presets: [reactCompilerPreset()] }),
      assetServiceWorkerPlugin(),
    ],
  };
});
