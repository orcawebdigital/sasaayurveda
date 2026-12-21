const express = require('express'), path = require('path'), { pages, layout } = require('./lib/site');
const app = express(); app.disable('x-powered-by'); app.use(require('compression')());
app.use(express.static(path.join(__dirname, 'public'), { maxAge: '7d', index: false }));
app.get('*', (req, res) => {
  const p = req.path.length > 1 ? req.path.replace(/\/$/, '') : '/', pg = pages[p];
  if (!pg) return res.status(404).send(layout('/404', { title: 'Page not found', html: '<section class="ph"><div class="wrap"><h1>Page not found</h1><p><a class="btn p" href="/">Go home</a></p></div></section>' }));
  res.send(layout(p, pg));
});
const port = process.env.PORT || 3000; app.listen(port, () => console.log('SASA Ayurveda running on port ' + port));
