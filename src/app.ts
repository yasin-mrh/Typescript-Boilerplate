import express from 'express';

import type { Express } from 'express';

const app: Express = express();

express.json();

export default app;