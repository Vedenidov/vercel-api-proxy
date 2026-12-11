export default async function handler(req, res) {
    // Разрешаем только POST-запросы от Telegram
    if (req.method !== 'POST') {
        return res.status(405).send('Method Not Allowed');
    }

    try {
        const update = req.body;
        const SERVER_URL = 'https://api.pizket.com/telegram/webhook';

        // Пересылаем тело обновления на ваш сервер
        await fetch(SERVER_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(update),
        });

        // Отвечаем Telegram-у, что всё приняли
        return res.status(200).send('OK');

    } catch (error) {
        console.error('Webhook forwarding error:', error);
        // Даже если пересылка не удалась, отвечаем 200, чтобы Telegram не ретраил бесконечно
        return res.status(200).send('OK');
    }
}
