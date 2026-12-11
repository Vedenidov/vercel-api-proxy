export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).send('Method Not Allowed');
    }

    try {
        const update = req.body;
        const SERVER_URL = 'https://api.pizket.com/telegram/webhook';

        await fetch(SERVER_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(update),
        });

        return res.status(200).send('OK');
    } catch (error) {
        console.error('Webhook forwarding error:', error);
        return res.status(200).send('OK');
    }
}
