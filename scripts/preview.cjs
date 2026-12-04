// Preview the production output with GitHub Pages missing-path behavior.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../build');
const types = {
	'.html': 'text/html; charset=utf-8',
	'.js': 'text/javascript; charset=utf-8',
	'.css': 'text/css; charset=utf-8',
	'.json': 'application/json',
	'.jpg': 'image/jpeg',
	'.jpeg': 'image/jpeg',
	'.png': 'image/png',
	'.ico': 'image/vnd.microsoft.icon',
	'.svg': 'image/svg+xml',
	'.woff2': 'font/woff2',
	'.pdf': 'application/pdf',
	'.txt': 'text/plain; charset=utf-8',
};
if (!fs.existsSync(path.join(root, 'index.html'))) {
	console.error('Run yarn build before yarn preview.');
	process.exit(1);
}
http.createServer((request, response) => {
	let pathname;
	try {
		pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
	} catch {
		response.writeHead(400).end('Invalid URL');
		return;
	}
	const file = path.resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
	if (!file.startsWith(root + path.sep)) {
		response.writeHead(403).end('Forbidden');
		return;
	}
	fs.stat(file, (error, stat) => {
		const exists = !error && stat.isFile();
		const target = exists ? file : path.join(root, '404.html');
		response.writeHead(exists ? 200 : 404, { 'Content-Type': types[path.extname(target)] || 'application/octet-stream' });
		fs.createReadStream(target).on('error', () => response.end()).pipe(response);
	});
}).listen(4173, '127.0.0.1', () => {
	console.log('Local: http://127.0.0.1:4173');
});
