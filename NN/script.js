const express = require('express');
const axios = require('axios');
const app = express();
const PORT = 3000;

// 您的API密钥
const API_KEY = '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';

// 允许跨域
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    next();
});
app.use(express.json());

// 聊天接口
app.post('/chat', async (req, res) => {
    try {
        const { question } = req.body;
        
        if (!question) {
            return res.json({ answer: '请提问' });
        }
        
        console.log('问题:', question);
        
        // 调用OpenRouter API
        const response = await axios.post(
            'https://openrouter.ai/api/v1/chat/completions',
            {
                model: 'gpt-3.5-turbo',
                messages: [{ role: 'user', content: question }],
                max_tokens: 500
            },
            {
                headers: {
                    'Authorization': `Bearer ${API_KEY}`,
                    'Content-Type': 'application/json'
                }
            }
        );
        
        const answer = response.data.choices[0].message.content;
        res.json({ answer });
        
    } catch (error) {
        console.error('错误:', error.message);
        
        // 如果API失败，返回模拟回复
        const mockAnswers = [
            "这是模拟回答，实际API调用失败。",
            "网络问题，暂时无法连接AI服务。",
            "请检查API密钥和网络连接。"
        ];
        
        res.json({ answer: mockAnswers[0] });
    }
});

// 启动
app.listen(PORT, () => {
    console.log(`✅ 后端启动: http://localhost:${PORT}`);
    console.log(`🔑 API密钥: ${API_KEY.substring(0, 15)}...`);
});