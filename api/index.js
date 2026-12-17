let appPromise;
let connection;

async function getApp() {
  if (appPromise) return appPromise;
  appPromise = (async () => {
    const [{ default: express }, { default: cors }, { default: mongoose }, { router }] = await Promise.all([
      import('express'),
      import('cors'),
      import('mongoose'),
      import('../server/src/routes.js')
    ]);
    const app = express();
    app.use(cors());
    app.use(express.json());
    app.use('/api', router);
    app.use(router);
    app.use((error, _req, res, _next) => {
      console.error(error);
      res.status(error.name === 'ValidationError' ? 400 : 500).json({
        message: 'Something went wrong',
        details: error.message
      });
    });
    return { app, mongoose };
  })();
  return appPromise;
}

async function connectDatabase(mongoose) {
  if (mongoose.connection.readyState === 1) return;
  if (!connection) connection = mongoose.connect(process.env.MONGO_URI);
  await connection;
}

export default async function handler(req, res) {
  const { app, mongoose } = await getApp();
  await connectDatabase(mongoose);
  return app(req, res);
}
