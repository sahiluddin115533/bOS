import { useState, useCallback } from 'react';
import { 
  Page, Layout, Card, IndexTable, Text, Badge, Box, BlockStack, InlineStack,
  Button, TextField, Select, Toast
} from '@shopify/polaris';
import { CheckIcon, AlertCircleIcon } from '@shopify/polaris-icons';

const INITIAL_LEDGER = [
  { id: '1', item: 'Potato', morningStock: 500, purchased: 200, sales: 650, unit: 'kg' },
  { id: '2', item: 'Onion', morningStock: 300, purchased: 150, sales: 400, unit: 'kg' },
  { id: '3', item: 'Tomato', morningStock: 150, purchased: 100, sales: 220, unit: 'kg' },
  { id: '4', item: 'Cabbage', morningStock: 80, purchased: 100, sales: 160, unit: 'kg' },
  { id: '5', item: 'Green Chilli', morningStock: 20, purchased: 15, sales: 30, unit: 'kg' }
];

export default function ChecklistPage() {
  const [ledger, setLedger] = useState(INITIAL_LEDGER.map(item => ({
    ...item,
    expectedStock: item.morningStock + item.purchased - item.sales,
    physicalCount: (item.morningStock + item.purchased - item.sales).toString() // defaults to expected
  })));

  const [toastActive, setToastActive] = useState(false);
  const toggleToastActive = useCallback(() => setToastActive((active) => !active), []);
  const toastMarkup = toastActive ? <Toast content="End of day checklist saved successfully!" onDismiss={toggleToastActive} /> : null;

  const handlePhysicalCountChange = useCallback((val, id) => {
    setLedger(ledger.map(item => item.id === id ? { ...item, physicalCount: val } : item));
  }, [ledger]);

  const handleSaveEod = useCallback(() => {
    // In a real app, this would save to the DB and update tomorrow's Morning Stock
    toggleToastActive();
  }, [toggleToastActive]);

  const rowMarkup = ledger.map(
    (item, index) => {
      const pCount = parseInt(item.physicalCount) || 0;
      const waste = item.expectedStock - pCount;
      const hasWaste = waste > 0;
      const isExtra = waste < 0; // if they count more than expected
      
      return (
        <IndexTable.Row id={item.id} key={item.id} position={index}>
          <IndexTable.Cell>
            <Text variant="bodyMd" fontWeight="bold" as="span">{item.item}</Text>
          </IndexTable.Cell>
          <IndexTable.Cell>
            <Text as="span" alignment="end">{item.morningStock} {item.unit}</Text>
          </IndexTable.Cell>
          <IndexTable.Cell>
            <Text as="span" alignment="end" tone="success">+{item.purchased} {item.unit}</Text>
          </IndexTable.Cell>
          <IndexTable.Cell>
            <Text as="span" alignment="end" tone="critical">-{item.sales} {item.unit}</Text>
          </IndexTable.Cell>
          <IndexTable.Cell>
            <Text as="span" alignment="end" fontWeight="bold">{item.expectedStock} {item.unit}</Text>
          </IndexTable.Cell>
          <IndexTable.Cell>
            <div style={{ width: '100px' }}>
              <TextField 
                type="number" 
                value={item.physicalCount} 
                onChange={(val) => handlePhysicalCountChange(val, item.id)} 
                autoComplete="off" 
                labelHidden 
                label="Physical Count"
              />
            </div>
          </IndexTable.Cell>
          <IndexTable.Cell>
            {waste === 0 ? (
              <Badge tone="success" icon={CheckIcon}>Matched</Badge>
            ) : hasWaste ? (
              <Badge tone="critical" icon={AlertCircleIcon}>{waste} {item.unit} Waste</Badge>
            ) : (
              <Badge tone="info" icon={AlertCircleIcon}>{Math.abs(waste)} {item.unit} Extra</Badge>
            )}
          </IndexTable.Cell>
        </IndexTable.Row>
      );
    }
  );

  const totalWasteItems = ledger.filter(i => (i.expectedStock - (parseInt(i.physicalCount) || 0)) > 0).length;

  return (
    <Page
      title="Daily Ledger & Checklist"
      subtitle="End-of-day reconciliation for Swiggy/Zepto dispatch"
      primaryAction={{ content: 'Save End of Day', onAction: handleSaveEod }}
    >
      <Layout>
        {/* KPI Cards */}
        <Layout.Section variant="oneThird">
          <Card>
            <BlockStack gap="200">
              <Text as="h3" variant="headingSm" color="subdued">Total Items Tracked</Text>
              <Text as="p" variant="heading3xl">{ledger.length}</Text>
            </BlockStack>
          </Card>
        </Layout.Section>
        <Layout.Section variant="oneThird">
          <Card>
            <BlockStack gap="200">
              <Text as="h3" variant="headingSm" color="subdued">Items with Wastage</Text>
              <Text as="p" variant="heading3xl" tone={totalWasteItems > 0 ? "critical" : "success"}>
                {totalWasteItems}
              </Text>
            </BlockStack>
          </Card>
        </Layout.Section>
        <Layout.Section variant="oneThird">
          <Card>
            <BlockStack gap="200">
              <Text as="h3" variant="headingSm" color="subdued">Reconciliation Status</Text>
              <Badge tone={totalWasteItems > 0 ? "warning" : "success"} size="large">
                {totalWasteItems > 0 ? "Needs Review" : "All Matched"}
              </Badge>
            </BlockStack>
          </Card>
        </Layout.Section>

        {/* Action Bar */}
        <Layout.Section>
          <Card>
            <InlineStack align="space-between" blockAlign="center">
              <InlineStack gap="400" blockAlign="center">
                <TextField label="Ledger Date" type="date" value={new Date().toISOString().split('T')[0]} onChange={() => {}} autoComplete="off" labelHidden />
                <Select
                  label="Filter by Platform"
                  labelHidden
                  options={['All Sales (Swiggy + Zepto)', 'Swiggy Only', 'Zepto Only']}
                  value="All Sales (Swiggy + Zepto)"
                  onChange={() => {}}
                />
              </InlineStack>
            </InlineStack>
          </Card>
        </Layout.Section>

        <Layout.Section>
          <Card padding="0">
            <Box padding="400" paddingBottom="0">
              <Text as="h3" variant="headingSm">Inventory Reconciliation</Text>
            </Box>
            <IndexTable
              resourceName={{ singular: 'item', plural: 'items' }}
              itemCount={ledger.length}
              selectable={false}
              headings={[
                { title: 'Item' },
                { title: 'Morning Stock', alignment: 'end' },
                { title: 'Purchased (+)', alignment: 'end' },
                { title: 'Sales (-)', alignment: 'end' },
                { title: 'Expected Closing', alignment: 'end' },
                { title: 'Physical Count (Actual)' },
                { title: 'Discrepancy (Waste)' },
              ]}
            >
              {rowMarkup}
            </IndexTable>
          </Card>
        </Layout.Section>
      </Layout>
      {toastMarkup}
    </Page>
  );
}
