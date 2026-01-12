const wppconnect = require('@wppconnect-team/wppconnect');

wppconnect.create().then(client => {
  client.onMessage(async message => {

    if (message.body.toLowerCase() === 'oi') {
      await client.sendText(message.from,
      'Olá! Escolha uma opção:\n1 - Orçamento\n2 - Horário\n3 - Falar com atendente');
    }

    if (message.body === '1') {
      await client.sendText(message.from,'Você escolheu ORÇAMENTO.');
    }

    if (message.body === '2') {
      await client.sendText(message.from,'Atendemos das 8h às 18h.');
    }

    if (message.body === '3') {
      await client.sendText(message.from,'Um atendente falará com você.');
    }

  });
  
});
