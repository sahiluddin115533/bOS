import { useState, useCallback } from 'react';
import { 
  Page, Layout, Card, FormLayout, TextField, Select, Button, 
  BlockStack, Text, InlineStack, Badge, Divider, Tabs, Box, Grid
} from '@shopify/polaris';

export default function SettingsPage() {
  const [selectedTab, setSelectedTab] = useState(0);

  const handleTabChange = useCallback(
    (selectedTabIndex) => setSelectedTab(selectedTabIndex),
    [],
  );

  const tabs = [
    {
      id: 'general',
      content: 'General',
      panelID: 'general-content',
    },
    {
      id: 'business',
      content: 'Business',
      panelID: 'business-content',
    },
    {
      id: 'users-security',
      content: 'Users & Security',
      panelID: 'users-security-content',
    },
    {
      id: 'automation-integrations',
      content: 'Automation & Integrations',
      panelID: 'automation-integrations-content',
    },
    {
      id: 'system',
      content: 'System',
      panelID: 'system-content',
    },
  ];

  // Placeholder save handler
  const handleSave = useCallback(() => {
    console.log('Saving settings...');
  }, []);

  return (
    <Page
      title="Zirodea bOS Settings"
      subtitle="Enterprise configuration and system preferences"
      primaryAction={{ content: 'Save changes', onAction: handleSave, tone: 'success', variant: 'primary' }}
    >
      <Tabs tabs={tabs} selected={selectedTab} onSelect={handleTabChange}>
        <Box paddingBlockStart="400">
          
          {/* TAB 1: GENERAL */}
          {selectedTab === 0 && (
            <Layout>
              <Layout.AnnotatedSection title="Company Profile" description="Manage your primary organization details and branding.">
                <Card>
                  <FormLayout>
                    <TextField label="Company Name" value="STI Vegetable Supplier" autoComplete="off" />
                    <TextField label="Contact Email" type="email" value="admin@zirodeabos.com" autoComplete="email" />
                    <TextField label="Primary Phone" type="tel" value="+91 98765 43210" autoComplete="tel" />
                  </FormLayout>
                </Card>
              </Layout.AnnotatedSection>

              <Layout.AnnotatedSection title="Appearance" description="Customize the visual theme and layout of the platform.">
                <Card>
                  <FormLayout>
                    <Select
                      label="Theme Preference"
                      options={[{label: 'System Default', value: 'system'}, {label: 'Light', value: 'light'}, {label: 'Dark', value: 'dark'}]}
                      value="system"
                    />
                    <Select
                      label="Sidebar Style"
                      options={[{label: 'Expanded', value: 'expanded'}, {label: 'Collapsed', value: 'collapsed'}]}
                      value="expanded"
                    />
                  </FormLayout>
                </Card>
              </Layout.AnnotatedSection>

              <Layout.AnnotatedSection title="Localization" description="Configure regional formats and timezones.">
                <Card>
                  <FormLayout>
                    <Select
                      label="Time Zone"
                      options={[{label: '(GMT+05:30) Chennai, Kolkata, Mumbai, New Delhi', value: 'Asia/Kolkata'}]}
                      value="Asia/Kolkata"
                    />
                    <Select
                      label="Currency"
                      options={[{label: 'Indian Rupee (INR)', value: 'INR'}, {label: 'US Dollar (USD)', value: 'USD'}]}
                      value="INR"
                    />
                  </FormLayout>
                </Card>
              </Layout.AnnotatedSection>
            </Layout>
          )}

          {/* TAB 2: BUSINESS */}
          {selectedTab === 1 && (
            <Layout>
              <Layout.AnnotatedSection title="Multi-Warehouse & Branches" description="Manage physical locations and logistics hubs.">
                <Card>
                  <BlockStack gap="400">
                    <InlineStack align="space-between" blockAlign="center">
                      <Text as="h3" variant="headingSm">Tegharia Warehouse</Text>
                      <Badge tone="success">Active - Primary</Badge>
                    </InlineStack>
                    <Divider />
                    <InlineStack align="space-between" blockAlign="center">
                      <Text as="h3" variant="headingSm">Golabari Cold Storage</Text>
                      <Badge tone="info">Active</Badge>
                    </InlineStack>
                    <Divider />
                    <Button variant="plain">Add New Warehouse / Branch</Button>
                  </BlockStack>
                </Card>
              </Layout.AnnotatedSection>

              <Layout.AnnotatedSection title="Inventory & Procurement" description="Rules for stock alerts, lot tracking, and PO approvals.">
                <Card>
                  <FormLayout>
                    <Select
                      label="Low Stock Alert Threshold"
                      options={[{label: '10% of Capacity', value: '10'}, {label: '20% of Capacity', value: '20'}]}
                      value="10"
                    />
                    <Select
                      label="Purchase Approval Workflow"
                      options={[{label: 'Auto-Approve < ₹50k', value: 'auto_50'}, {label: 'Manager Approval Required', value: 'manager'}]}
                      value="auto_50"
                    />
                  </FormLayout>
                </Card>
              </Layout.AnnotatedSection>
              
              <Layout.AnnotatedSection title="Finance & Sales" description="Tax configuration, credit limits, and invoice settings.">
                <Card>
                  <FormLayout>
                    <TextField label="GST/VAT Number" value="22AAAAA0000A1Z5" autoComplete="off" />
                    <Select
                      label="Default Payment Terms"
                      options={[{label: 'Net 15', value: '15'}, {label: 'Net 30', value: '30'}, {label: 'Due on Receipt', value: '0'}]}
                      value="15"
                    />
                  </FormLayout>
                </Card>
              </Layout.AnnotatedSection>
            </Layout>
          )}

          {/* TAB 3: USERS & SECURITY */}
          {selectedTab === 2 && (
            <Layout>
              <Layout.AnnotatedSection title="Roles & Permissions (RBAC)" description="Configure access levels for Owners, Managers, Drivers, etc.">
                <Card>
                  <BlockStack gap="400">
                    <InlineStack align="space-between">
                      <Text as="h3" variant="headingSm">Owner</Text>
                      <Badge tone="success">Full Access</Badge>
                    </InlineStack>
                    <InlineStack align="space-between">
                      <Text as="h3" variant="headingSm">Warehouse Manager</Text>
                      <Badge tone="info">Inventory, Packing, Logistics</Badge>
                    </InlineStack>
                    <InlineStack align="space-between">
                      <Text as="h3" variant="headingSm">Packing Employee</Text>
                      <Badge>View Orders, Mark Complete</Badge>
                    </InlineStack>
                    <Button variant="plain">Manage Role Matrix</Button>
                  </BlockStack>
                </Card>
              </Layout.AnnotatedSection>

              <Layout.AnnotatedSection title="Authentication Policies" sectioned description="Configure Multi-Factor Authentication (MFA) and login methods.">
                <Card>
                  <BlockStack gap="400">
                    <InlineStack align="space-between" blockAlign="center">
                      <Text as="h3" variant="headingSm">Google Sign-In</Text>
                      <Badge tone="success">Enabled</Badge>
                    </InlineStack>
                    <Divider />
                    <InlineStack align="space-between" blockAlign="center">
                      <Text as="h3" variant="headingSm">Biometric / Passkey</Text>
                      <Badge tone="success">Enabled</Badge>
                    </InlineStack>
                    <Divider />
                    <InlineStack align="space-between" blockAlign="center">
                      <BlockStack>
                        <Text as="h3" variant="headingSm">Two-Factor Auth (2FA)</Text>
                        <Text as="p" variant="bodySm" color="subdued">Mandatory for Managers and Owners.</Text>
                      </BlockStack>
                      <Button>Configure</Button>
                    </InlineStack>
                  </BlockStack>
                </Card>
              </Layout.AnnotatedSection>

              <Layout.AnnotatedSection title="Device & Session Management" description="Monitor active sessions and track IP addresses.">
                <Card>
                  <BlockStack gap="400">
                    <InlineStack align="space-between" blockAlign="center">
                      <BlockStack>
                        <Text as="h3" variant="headingSm">Windows 11 (Chrome)</Text>
                        <Text as="p" variant="bodySm" color="subdued">IP: 192.168.1.5 • Kolkata</Text>
                      </BlockStack>
                      <Badge tone="success">Current Session</Badge>
                    </InlineStack>
                    <Divider />
                    <Button tone="critical" variant="plain">Logout All Other Devices</Button>
                  </BlockStack>
                </Card>
              </Layout.AnnotatedSection>
            </Layout>
          )}

          {/* TAB 4: AUTOMATION & INTEGRATIONS */}
          {selectedTab === 3 && (
            <Layout>
              <Layout.AnnotatedSection title="AI Settings" description="Configure predictive analytics and the embedded AI Chat Assistant.">
                <Card>
                  <BlockStack gap="400">
                    <InlineStack align="space-between" blockAlign="center">
                      <BlockStack>
                        <Text as="h3" variant="headingSm">Zirodea AI Assistant</Text>
                        <Text as="p" variant="bodySm" color="subdued">Voice and text conversational engine.</Text>
                      </BlockStack>
                      <Badge tone="success">Active</Badge>
                    </InlineStack>
                    <Divider />
                    <FormLayout>
                      <Select
                        label="Predictive Engine Mode"
                        options={[{label: 'Aggressive (Highest Yield)', value: 'agg'}, {label: 'Conservative (Lowest Risk)', value: 'cons'}]}
                        value="cons"
                      />
                    </FormLayout>
                  </BlockStack>
                </Card>
              </Layout.AnnotatedSection>

              <Layout.AnnotatedSection title="Third-Party Integrations" description="Sync with external platforms via REST API.">
                <Card>
                  <BlockStack gap="400">
                    <Grid>
                      <Grid.Cell columnSpan={{xs: 6, sm: 3, md: 3, lg: 6, xl: 6}}>
                        <Card background="bg-surface-secondary">
                          <BlockStack gap="200" align="center">
                            <Text as="h3" variant="headingSm">Shopify</Text>
                            <Badge>Connected</Badge>
                          </BlockStack>
                        </Card>
                      </Grid.Cell>
                      <Grid.Cell columnSpan={{xs: 6, sm: 3, md: 3, lg: 6, xl: 6}}>
                        <Card background="bg-surface-secondary">
                          <BlockStack gap="200" align="center">
                            <Text as="h3" variant="headingSm">WhatsApp Cloud API</Text>
                            <Badge tone="success">Active</Badge>
                          </BlockStack>
                        </Card>
                      </Grid.Cell>
                      <Grid.Cell columnSpan={{xs: 6, sm: 3, md: 3, lg: 6, xl: 6}}>
                        <Card background="bg-surface-secondary">
                          <BlockStack gap="200" align="center">
                            <Text as="h3" variant="headingSm">Tally / ERPNext</Text>
                            <Button size="micro">Configure</Button>
                          </BlockStack>
                        </Card>
                      </Grid.Cell>
                    </Grid>
                  </BlockStack>
                </Card>
              </Layout.AnnotatedSection>
            </Layout>
          )}

          {/* TAB 5: SYSTEM */}
          {selectedTab === 4 && (
            <Layout>
              <Layout.AnnotatedSection title="Backup & Recovery" description="Cloud synchronization and offline mode settings.">
                <Card>
                  <BlockStack gap="400">
                    <InlineStack align="space-between" blockAlign="center">
                      <BlockStack>
                        <Text as="h3" variant="headingSm">Continuous Cloud Sync</Text>
                        <Text as="p" variant="bodySm" color="subdued">Last synced: 2 minutes ago</Text>
                      </BlockStack>
                      <Badge tone="success">Healthy</Badge>
                    </InlineStack>
                    <Divider />
                    <Button variant="plain">Manual Encrypted Backup</Button>
                  </BlockStack>
                </Card>
              </Layout.AnnotatedSection>

              <Layout.AnnotatedSection title="Developer & API" description="OAuth Apps, Webhooks, and API tokens.">
                <Card>
                  <BlockStack gap="400">
                    <InlineStack align="space-between">
                      <Text as="h3" variant="headingSm">Production API Key</Text>
                      <Button size="micro">Reveal</Button>
                    </InlineStack>
                    <Divider />
                    <Button variant="plain">View Developer Logs</Button>
                  </BlockStack>
                </Card>
              </Layout.AnnotatedSection>

              <Layout.AnnotatedSection title="Audit System" description="Immutable system logs.">
                <Card>
                  <BlockStack gap="400">
                    <Text as="p" variant="bodyMd">
                      All edits, deletions, logins, stock changes, and payments are recorded permanently.
                    </Text>
                    <Button>Export Audit Trail</Button>
                  </BlockStack>
                </Card>
              </Layout.AnnotatedSection>
            </Layout>
          )}

        </Box>
      </Tabs>
    </Page>
  );
}
