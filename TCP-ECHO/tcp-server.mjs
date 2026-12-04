// tcp-server.mjs
import net from 'node:net';

const server = net.createServer((socket) => {
  console.log('verbunden:', socket.remoteAddress, socket.remotePort);
  socket.write('Hallo! Schreib etwas.\n');

  socket.on('data', (data) => {
    socket.write('Echo: ' + data.toString().toUpperCase());
  });
  socket.on('end', () => console.log('getrennt'));
});

server.listen(4000, () => console.log('TCP-Server auf Port 4000'));