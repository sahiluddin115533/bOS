import { useState, useEffect } from 'react';
import { 
  Page, Layout, Card, BlockStack, Text, Button, InlineStack, Badge, 
  DataTable, Icon, Box
} from '@shopify/polaris';
import { ClockIcon, CalendarIcon, PersonIcon } from '@shopify/polaris-icons';
import { useAuth } from '../contexts/AuthContext';

export default function AttendancePage() {
  const { user } = useAuth();
  const [time, setTime] = useState(new Date());
  const [punchedIn, setPunchedIn] = useState(false);
  const [punchLog, setPunchLog] = useState([
    { id: 1, name: 'Imran Khan', role: 'Owner', action: 'Punch In', time: '08:45 AM', status: 'On Time' },
    { id: 2, name: 'Sarah Ahmed', role: 'HR Manager', action: 'Punch In', time: '09:10 AM', status: 'Late' },
    { id: 3, name: 'Rahul Sharma', role: 'Delivery Manager', action: 'Punch Out', time: '11:30 AM', status: 'Early Leave' },
    { id: 4, name: 'Anita Patel', role: 'Packing Employee', action: 'Punch In', time: '08:55 AM', status: 'On Time' },
  ]);

  // Live clock
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handlePunch = () => {
    const newAction = punchedIn ? 'Punch Out' : 'Punch In';
    const newLog = {
      id: Date.now(),
      name: user?.name || 'Current User',
      role: user?.role || 'Staff',
      action: newAction,
      time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: punchedIn ? 'Regular Out' : 'On Time'
    };
    
    setPunchLog([newLog, ...punchLog]);
    setPunchedIn(!punchedIn);
  };

  const rows = punchLog.map(log => [
    <BlockStack gap="100" key={`employee-${log.id}`}>
      <Text as="span" variant="bodyMd" fontWeight="bold">{log.name}</Text>
      <Text as="span" variant="bodySm" color="subdued">{log.role}</Text>
    </BlockStack>,
    <Badge tone={log.action === 'Punch In' ? 'success' : undefined} key={`action-${log.id}`}>
      {log.action}
    </Badge>,
    <Text as="span" numeric key={`time-${log.id}`}>{log.time}</Text>,
    <Badge 
      tone={log.status === 'On Time' ? 'success' : log.status === 'Late' ? 'critical' : undefined} 
      key={`status-${log.id}`}
    >
      {log.status}
    </Badge>
  ]);

  return (
    <Page
      title="Attendance"
      subtitle="Track daily staff punches and manage time logs."
      primaryAction={(
        <Button 
          variant={punchedIn ? "primary" : "primary"}
          tone={punchedIn ? "critical" : "success"}
          size="large"
          onClick={handlePunch}
        >
          {punchedIn ? 'Punch Out' : 'Punch In'}
        </Button>
      )}
    >
      <Layout>
        <Layout.Section>
          <Card>
            <InlineStack align="space-between" blockAlign="center">
              <InlineStack gap="400" blockAlign="center">
                <Box background="bg-surface-secondary" padding="300" borderRadius="200">
                  <Icon source={ClockIcon} tone="base" />
                </Box>
                <BlockStack gap="100">
                  <Text as="h2" variant="headingLg">
                    {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </Text>
                  <Text as="p" variant="bodySm" color="subdued">
                    {time.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })}
                  </Text>
                </BlockStack>
              </InlineStack>

              <BlockStack gap="100" inlineAlign="end">
                <Text as="h3" variant="headingSm">{user?.name || 'Employee'}</Text>
                <Badge tone={punchedIn ? 'success' : undefined}>
                  {punchedIn ? 'Currently Clocked In' : 'Currently Clocked Out'}
                </Badge>
              </BlockStack>
            </InlineStack>
          </Card>
        </Layout.Section>

        {/* Stats Grid */}
        <Layout.Section variant="oneThird">
          <Card>
            <BlockStack gap="200">
              <InlineStack align="space-between" blockAlign="center">
                <Text as="h3" variant="headingSm" color="subdued">Present Today</Text>
                <Badge tone="success">92%</Badge>
              </InlineStack>
              <Text as="p" variant="heading3xl">148</Text>
            </BlockStack>
          </Card>
        </Layout.Section>

        <Layout.Section variant="oneThird">
          <Card>
            <BlockStack gap="200">
              <InlineStack align="space-between" blockAlign="center">
                <Text as="h3" variant="headingSm" color="subdued">Late Arrivals</Text>
                <Badge tone="critical">12%</Badge>
              </InlineStack>
              <Text as="p" variant="heading3xl">14</Text>
            </BlockStack>
          </Card>
        </Layout.Section>

        <Layout.Section variant="oneThird">
          <Card>
            <BlockStack gap="200">
              <InlineStack align="space-between" blockAlign="center">
                <Text as="h3" variant="headingSm" color="subdued">On Leave</Text>
              </InlineStack>
              <Text as="p" variant="heading3xl">5</Text>
            </BlockStack>
          </Card>
        </Layout.Section>

        <Layout.Section>
          <Card padding="0">
            <Box padding="400" paddingBottom="200">
              <Text as="h3" variant="headingMd">Recent Activity Log</Text>
            </Box>
            <DataTable
              columnContentTypes={['text', 'text', 'numeric', 'text']}
              headings={['Employee', 'Action', 'Time', 'Status']}
              rows={rows}
              hasZebraStripingOnData
            />
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}
