const mineflayer = require('mineflayer');
const http = require('http');

http.createServer((req, res) => {
  res.write('Bot is alive!');
  res.end();
}).listen(process.env.PORT || 3000);

function createBot() {
  const bot = mineflayer.createBot({
    host: 'de2.play2free.cc',
    port: 24841,
    username: 'AFK_Bot',
    version: '1.21.4'
  });

  bot.on('spawn', () => {
    console.log('Bot joined successfully!');
    setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 500);
    }, 30000);
  });

  bot.on('end', () => {
    console.log('Bot disconnected, reconnecting in 5s...');
    setTimeout(createBot, 5000);
  });

  bot.on('error', (err) => console.log('Error:', err.message));
}

createBot();
