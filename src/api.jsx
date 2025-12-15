export const callChatbotAPI = async (message, botType) => {
    try {
        const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: 'claude-sonnet-4-20250514',
                max_tokens: 1000,
                system: botType === 'A'
                    ? 'You are Chatbot A, a helpful and friendly assistant focused on providing concise answers.'
                    : 'You are Chatbot B, a creative and enthusiastic assistant who loves to provide detailed explanations.',
                messages: [
                    { role: 'user', content: message }
                ],
            }),
        });

        const data = await response.json();
        return data.content[0].text;
    } catch (error) {
        console.error('API Error:', error);
        return 'Sorry, I encountered an error. Please try again.';
    }
};