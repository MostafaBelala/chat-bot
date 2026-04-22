const ZAI = require('z-ai-web-dev-sdk');

async function test() {
  try {
    console.log('Creating ZAI instance...');
    const zai = await ZAI.create();
    console.log('ZAI instance created successfully');
    
    console.log('\nTesting chat completion...');
    const completion = await zai.chat.completions.create({
      messages: [
        { role: 'user', content: 'Hello, who are you?' }
      ],
      thinking: { type: 'disabled' }
    });
    
    console.log('Response:', JSON.stringify(completion, null, 2));
  } catch (err) {
    console.error('Error:', err.message);
  }
}

test();