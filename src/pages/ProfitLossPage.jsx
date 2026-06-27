import { useState } from 'react';
import { 
  Page, Layout, Card, IndexTable, Text, Badge, useIndexResourceState, Box, BlockStack, InlineStack,
  Button, TextField, Select
} from '@shopify/polaris';
import { PrintIcon, ExportIcon, AlertCircleIcon } from '@shopify/polaris-icons';

const DAILY_PROFIT_DATA = [
  { 
    id: 'PL-001', 
    company: 'Zepto (PJTJ Technologies)', 
    grossRevenue: 125000, 
    companyCutPct: 8, 
    wasteLoss: 1200,
    driverCost: 800,
    packingCost: 1500,
    netProfit: 111500
  },
  { 
    id: 'PL-002', 
    company: 'Swiggy (Kiranakart Wholesale)', 
    grossRevenue: 98000, 
    companyCutPct: 10, 
    wasteLoss: 800,
    driverCost: 500,
    packingCost: 1200,
    netProfit: 85700
  },
  { 
    id: 'PL-003', 
    company: 'Blinkit', 
    grossRevenue: 45000, 
    companyCutPct: 12, 
    wasteLoss: 300,
    driverCost: 300,
    packingCost: 600,
    netProfit: 38400
  }
];

export default function ProfitLossPage() {
  const [data] = useState(DAILY_PROFIT_DATA);

  const {selectedResources, allResourcesSelected, handleSelectionChange} =
    useIndexResourceState(data);

  // Calculations
  const totalGross = data.reduce((acc, curr) => acc + curr.grossRevenue, 0);
  const totalCompanyCuts = data.reduce((acc, curr) => acc + (curr.grossRevenue * (curr.companyCutPct / 100)), 0);
  const totalWaste = data.reduce((acc, curr) => acc + curr.wasteLoss, 0);
  const totalOperating = data.reduce((acc, curr) => acc + curr.driverCost + curr.packingCost, 0);
  const totalNet = data.reduce((acc, curr) => acc + curr.netProfit, 0);

  const rowMarkup = data.map(
    (row, index) => {
      const companyCutVal = (row.grossRevenue * (row.companyCutPct / 100));
      return (
        <IndexTable.Row
          id={row.id}
          key={row.id}
          selected={selectedResources.includes(row.id)}
          position={index}
        >
          <IndexTable.Cell>
            <Text variant="bodyMd" fontWeight="bold" as="span">{row.company}</Text>
          </IndexTable.Cell>
          <IndexTable.Cell>
            <Text as="span" numeric>₹{row.grossRevenue.toLocaleString()}</Text>
          </IndexTable.Cell>
          <IndexTable.Cell>
            <Badge tone="critical">-{row.companyCutPct}% (₹{companyCutVal.toLocaleString()})</Badge>
          </IndexTable.Cell>
          <IndexTable.Cell>
            <Text as="span" numeric tone="critical">₹{row.wasteLoss.toLocaleString()}</Text>
          </IndexTable.Cell>
          <IndexTable.Cell>
            <Text as="span" numeric tone="subdued">₹{(row.driverCost + row.packingCost).toLocaleString()}</Text>
          </IndexTable.Cell>
          <IndexTable.Cell>
            <Text variant="bodyMd" fontWeight="bold" as="span" numeric tone="success">
              ₹{row.netProfit.toLocaleString()}
            </Text>
          </IndexTable.Cell>
        </IndexTable.Row>
      );
    }
  );

  return (
    <Page
      title="Daily Profit & Loss Analysis"
      subtitle="End-of-day financial breakdown including company cuts, waste, and operating costs."
      primaryAction={{ content: 'Print Report', icon: PrintIcon, onAction: () => window.print() }}
      secondaryActions={[{ content: 'Download CSV', icon: ExportIcon }]}
    >
      <Layout>
        {/* KPI Cards */}
        <Layout.Section variant="oneThird">
          <Card>
            <BlockStack gap="200">
              <Text as="h3" variant="headingSm" color="subdued">Total Gross Revenue</Text>
              <Text as="p" variant="heading3xl">₹{totalGross.toLocaleString()}</Text>
            </BlockStack>
          </Card>
        </Layout.Section>
        <Layout.Section variant="oneThird">
          <Card>
            <BlockStack gap="200">
              <Text as="h3" variant="headingSm" color="subdued">Total Deductions (Cuts + Waste + Ops)</Text>
              <Text as="p" variant="heading3xl" tone="critical">
                ₹{(totalCompanyCuts + totalWaste + totalOperating).toLocaleString()}
              </Text>
            </BlockStack>
          </Card>
        </Layout.Section>
        <Layout.Section variant="oneThird">
          <Card>
            <BlockStack gap="200">
              <Text as="h3" variant="headingSm" color="subdued">Final Net Profit</Text>
              <Text as="p" variant="heading3xl" tone="success">
                ₹{totalNet.toLocaleString()}
              </Text>
            </BlockStack>
          </Card>
        </Layout.Section>

        {/* Action Bar */}
        <Layout.Section>
          <Card>
            <InlineStack align="space-between" blockAlign="center">
              <InlineStack gap="400" blockAlign="center">
                <TextField label="Report Date" type="date" value="2026-06-27" onChange={() => {}} autoComplete="off" labelHidden />
                <Select
                  label="Filter by Company"
                  labelHidden
                  options={['All Companies', 'Zepto', 'Swiggy']}
                  value="All Companies"
                  onChange={() => {}}
                />
              </InlineStack>
              <Badge tone="info" icon={AlertCircleIcon}>Auto-synced with Google Sheets</Badge>
            </InlineStack>
          </Card>
        </Layout.Section>

        <Layout.Section>
          <Card padding="0">
            <Box padding="400" paddingBottom="0">
              <Text as="h3" variant="headingSm">Daily Ledger: {new Date().toLocaleDateString('en-GB')}</Text>
            </Box>
            <IndexTable
              resourceName={{ singular: 'entry', plural: 'entries' }}
              itemCount={data.length}
              selectedItemsCount={
                allResourcesSelected ? 'All' : selectedResources.length
              }
              onSelectionChange={handleSelectionChange}
              headings={[
                {title: 'Client / Company'},
                {title: 'Gross Revenue', alignment: 'end'},
                {title: 'Company Cut (%)', alignment: 'end'},
                {title: 'Waste Loss', alignment: 'end'},
                {title: 'Operating Cost', alignment: 'end'},
                {title: 'Net Profit', alignment: 'end'},
              ]}
            >
              {rowMarkup}
            </IndexTable>
          </Card>
        </Layout.Section>

        {/* Additional Expenses / Off-book Section */}
        <Layout.Section>
          <Card>
            <BlockStack gap="400">
              <Text as="h3" variant="headingMd">Miscellaneous Daily Expenses (Off-book)</Text>
              <Text as="p" variant="bodyMd" color="subdued">
                Record police challans, vehicle breakdown costs, or emergency local purchases here. These deduct directly from the Final Net Profit.
              </Text>
              <InlineStack gap="300" blockAlign="end">
                <TextField label="Expense Description" placeholder="e.g. Police Challan - Vehicle WB-02-1234" autoComplete="off" />
                <TextField label="Amount (₹)" type="number" placeholder="500" autoComplete="off" />
                <Button variant="primary">Record Expense</Button>
              </InlineStack>
            </BlockStack>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}
