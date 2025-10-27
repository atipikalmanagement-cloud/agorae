// Vercel Serverless Function para Anthropic (v2.1 - Melhorada)
// Caminho: api/anthropic.js

export default async function handler(req, res) {
    // CORS Headers
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

    // Handle OPTIONS (preflight)
    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    // Log inicial
    console.log('=== ANTHROPIC FUNCTION CALLED ===');
    console.log('Method:', req.method);
    console.log('Headers:', JSON.stringify(req.headers, null, 2));

    // Só aceitar POST
    if (req.method !== 'POST') {
        console.log('ERROR: Method not allowed:', req.method);
        return res.status(405).json({ 
            error: 'Method not allowed',
            method: req.method,
            allowed: 'POST'
        });
    }

    try {
        // Log do body recebido
        console.log('Body received:', JSON.stringify(req.body, null, 2));

        const { messages, system, max_tokens = 300 } = req.body;

        // Validações
        if (!messages || !Array.isArray(messages) || messages.length === 0) {
            console.log('ERROR: Invalid messages');
            return res.status(400).json({
                error: 'Parâmetro "messages" é obrigatório e deve ser um array não vazio',
                received: { messages, system, max_tokens }
            });
        }

        // API Key - Tenta de várias fontes
        const ANTHROPIC_KEY = process.env.ANTHROPIC_API_KEY || 
                             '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';

        console.log('API Key disponível:', ANTHROPIC_KEY ? 'SIM (primeiros 20 chars: ' + ANTHROPIC_KEY.substring(0, 20) + '...)' : 'NÃO');

        if (!ANTHROPIC_KEY || !ANTHROPIC_KEY.startsWith('sk-ant-')) {
            console.log('ERROR: Invalid or missing API key');
            return res.status(500).json({
                error: 'API Key da Anthropic não configurada corretamente',
                hint: 'Verifica variáveis de ambiente no Vercel'
            });
        }

        console.log('Preparando request para Anthropic API...');
        console.log('Messages count:', messages.length);
        console.log('System prompt length:', system ? system.length : 0);
        console.log('Max tokens:', max_tokens);

        const requestBody = {
            model: 'claude-3-5-sonnet-20241022',
            max_tokens: max_tokens,
            messages: messages
        };

        if (system) {
            requestBody.system = system;
        }

        console.log('Request body:', JSON.stringify(requestBody, null, 2));

        // Fazer chamada à API da Anthropic
        console.log('Calling Anthropic API...');
        const startTime = Date.now();

        const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': ANTHROPIC_KEY,
                'anthropic-version': '2023-06-01'
            },
            body: JSON.stringify(requestBody)
        });

        const duration = Date.now() - startTime;
        console.log('Anthropic API response status:', response.status);
        console.log('Response time:', duration + 'ms');
        console.log('Response headers:', JSON.stringify(Object.fromEntries(response.headers.entries()), null, 2));

        if (!response.ok) {
            const errorText = await response.text();
            console.log('ERROR from Anthropic API:', errorText);
            
            let errorData;
            try {
                errorData = JSON.parse(errorText);
            } catch (e) {
                errorData = { raw: errorText };
            }

            console.log('Parsed error:', JSON.stringify(errorData, null, 2));

            return res.status(response.status).json({
                error: 'Erro na API Anthropic',
                status: response.status,
                message: errorData.error?.message || errorData.message || 'Erro desconhecido',
                details: errorData,
                duration: duration + 'ms'
            });
        }

        const data = await response.json();
        console.log('SUCCESS! Response received');
        console.log('Response content length:', JSON.stringify(data).length);
        console.log('Response preview:', JSON.stringify(data).substring(0, 200) + '...');

        return res.status(200).json(data);

    } catch (error) {
        console.error('=== CRITICAL ERROR ===');
        console.error('Error name:', error.name);
        console.error('Error message:', error.message);
        console.error('Error stack:', error.stack);

        return res.status(500).json({
            error: 'Erro interno no servidor',
            message: error.message,
            type: error.name,
            stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
        });
    }
}
