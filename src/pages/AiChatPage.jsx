import { useState, useCallback } from 'react';
import { 
  Page, Layout, Card, TextField, Button, BlockStack, Text, 
  InlineStack, Avatar, Box, Scrollable
} from '@shopify/polaris';
import { SendIcon } from '@shopify/polaris-icons';
import { useAuth } from '../contexts/AuthContext';

export default function AiChatPage() {
  const { user } = useAuth();
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, role: 'assistant', content: 'Hello! I am Zirodea AI, your intelligent business assistant. How can I help you analyze your data today?' }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = useCallback(() => {
    if (!prompt.trim()) return;
    
    const newUserMsg = { id: Date.now(), role: 'user', content: prompt };
    setMessages(prev => [...prev, newUserMsg]);
    setPrompt('');
    setIsTyping(true);

    // Mock AI response
    setTimeout(() => {
      const response = generateMockResponse(newUserMsg.content);
      setMessages(prev => [...prev, { id: Date.now() + 1, role: 'assistant', content: response }]);
      setIsTyping(false);
    }, 1200);
  }, [prompt]);

  const generateMockResponse = (query) => {
    const q = query.toLowerCase();
    if (q.includes('sales') || q.includes('revenue')) {
      return 'Based on this week\'s data, your revenue is up 12.5%. The top selling item was "Potato 50kg".';
    }
    if (q.includes('stock') || q.includes('inventory')) {
      return 'You currently have 12 items running low on stock. Would you like me to draft a purchase order for them?';
    }
    return "I've analyzed your request. As an AI prototype, I'm currently limited to analyzing basic sales and inventory queries in this demo environment.";
  };

  return (
    <Page title="AI Assistant" subtitle="Powered by advanced business intelligence">
      <Layout>
        <Layout.Section>
          <Card padding="0">
            <Box background="bg-surface-secondary" minHeight="500px" style={{ position: 'relative', display: 'flex', flexDirection: 'column' }}>
              
              {/* Chat History */}
              <Scrollable style={{ height: '400px', padding: '24px' }}>
                <BlockStack gap="400">
                  {messages.map(msg => (
                    <InlineStack 
                      key={msg.id} 
                      align={msg.role === 'user' ? 'end' : 'start'} 
                      gap="300"
                      wrap={false}
                    >
                      {msg.role === 'assistant' && (
                        <Avatar source="https://cdn.shopify.com/s/files/1/0262/4071/2726/files/emptystate-files.png" size="sm" />
                      )}
                      
                      <Box 
                        padding="300" 
                        borderRadius="200" 
                        background={msg.role === 'user' ? 'bg-fill-brand-active' : 'bg-surface'}
                        borderWidth={msg.role === 'assistant' ? '025' : '0'}
                        borderColor="border-subdued"
                        maxWidth="70%"
                      >
                        <Text 
                          as="p" 
                          variant="bodyMd" 
                          color={msg.role === 'user' ? 'text-inverse' : 'text'}
                        >
                          {msg.content}
                        </Text>
                      </Box>
                      
                      {msg.role === 'user' && (
                        <Avatar initials={user?.name?.[0] || 'U'} size="sm" />
                      )}
                    </InlineStack>
                  ))}
                  
                  {isTyping && (
                    <InlineStack align="start" gap="300">
                      <Avatar source="https://cdn.shopify.com/s/files/1/0262/4071/2726/files/emptystate-files.png" size="sm" />
                      <Box padding="300" borderRadius="200" background="bg-surface">
                        <Text as="p" variant="bodyMd" color="subdued">Zirodea AI is thinking...</Text>
                      </Box>
                    </InlineStack>
                  )}
                </BlockStack>
              </Scrollable>

              {/* Input Area */}
              <Box padding="300" borderBlockStartWidth="025" borderColor="border-subdued" background="bg-surface">
                <InlineStack gap="300" wrap={false} blockAlign="center">
                  <div style={{ flexGrow: 1 }}>
                    <TextField
                      value={prompt}
                      onChange={setPrompt}
                      placeholder="Ask about your sales, inventory, or staff..."
                      autoComplete="off"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          handleSend();
                        }
                      }}
                    />
                  </div>
                  <Button 
                    icon={SendIcon} 
                    variant="primary" 
                    onClick={handleSend}
                    disabled={!prompt.trim() || isTyping}
                  >
                    Ask AI
                  </Button>
                </InlineStack>
              </Box>

            </Box>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}
