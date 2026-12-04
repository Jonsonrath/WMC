// tcp-client.mjs
import net from 'node:net';

const [host = 'localhost', port = '4000'] = process.argv.slice(2);
const socket = net.connect(Number(port), host);

process.stdin.pipe(socket);    // Tastatur  -> Socket
socket.pipe(process.stdout);   // Socket    -> Bildschirm
socket.on('error', (err) => console.error('Fehler:', err.code));
