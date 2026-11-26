import { Hono } from 'hono'
import { cors } from "hono/cors";
import type { Bindings } from 'hono/types'

import weather from './routes/weather.js'
import forecast from './routes/forecast.js'
import airQuality from './routes/air-quality.js'
import alerts from './routes/alerts.js'

const app = new Hono<{ Bindings: Bindings }>()

app.use(
  "*",
  cors({
    origin: [
      "https://cameronselb.com",
      "http://localhost:3000",
    ],
  })
);

app.get('/', (c) => {
  return c.json('Weather Backend')
})

app.route('/weather', weather)
app.route('/forecast', forecast)
app.route('/air-quality', airQuality)
app.route('/alerts', alerts)

export default app
