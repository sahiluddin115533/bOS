import { useState } from 'react';
import { 
  Page, Layout, Card, IndexTable, Text, Badge, useIndexResourceState, Box, BlockStack, InlineStack
} from '@shopify/polaris';

export default function FleetPage() {
  const [fleet] = useState([
    { id: 'WB-04E-1234', type: 'Refrigerated Truck', driver: 'Arjun Das', status: 'In Transit', location: 'NH-16, Howrah', eta: '45 mins' },
    { id: 'WB-04E-5678', type: 'Delivery Van', driver: 'Ravi Kumar', status: 'Idle', location: 'Tegharia WH', eta: '-' },
    { id: 'WB-11B-9012', type: 'Delivery Van', driver: 'Suresh Singh', status: 'Maintenance', location: 'Garage', eta: '-' },
    { id: 'WB-11B-3456', type: 'Refrigerated Truck', driver: 'Kunal Roy', status: 'In Transit', location: 'Salt Lake Sector V', eta: '10 mins' },
  ]);

  const resourceName = {
    singular: 'vehicle',
    plural: 'vehicles',
  };

  const {selectedResources, allResourcesSelected, handleSelectionChange} =
    useIndexResourceState(fleet);

  const rowMarkup = fleet.map(
    (
      {id, type, driver, status, location, eta},
      index,
    ) => (
      <IndexTable.Row
        id={id}
        key={id}
        selected={selectedResources.includes(id)}
        position={index}
      >
        <IndexTable.Cell>
          <BlockStack gap="100">
            <Text variant="bodyMd" fontWeight="bold" as="span">{id}</Text>
            <Text variant="bodySm" color="subdued" as="span">{type}</Text>
          </BlockStack>
        </IndexTable.Cell>
        <IndexTable.Cell>
          <Text as="span">{driver}</Text>
        </IndexTable.Cell>
        <IndexTable.Cell>
          <Badge tone={
            status === 'In Transit' ? 'info' : 
            status === 'Idle' ? 'success' : 'critical'
          }>
            {status}
          </Badge>
        </IndexTable.Cell>
        <IndexTable.Cell>
          <Text as="span">{location}</Text>
        </IndexTable.Cell>
        <IndexTable.Cell>
          <Text as="span" alignment="end">{eta}</Text>
        </IndexTable.Cell>
      </IndexTable.Row>
    ),
  );

  return (
    <Page
      title="Fleet & Logistics"
      subtitle="Track delivery vehicles and drivers in real-time"
      primaryAction={{ content: 'Dispatch vehicle' }}
    >
      <Layout>
        {/* KPI Cards */}
        <Layout.Section variant="oneThird">
          <Card>
            <BlockStack gap="200">
              <Text as="h3" variant="headingSm" color="subdued">Active Vehicles</Text>
              <Text as="p" variant="heading3xl">4</Text>
            </BlockStack>
          </Card>
        </Layout.Section>
        <Layout.Section variant="oneThird">
          <Card>
            <BlockStack gap="200">
              <Text as="h3" variant="headingSm" color="subdued">On-Time Delivery Rate</Text>
              <InlineStack blockAlign="center" gap="200">
                <Text as="p" variant="heading3xl">96.5%</Text>
                <Badge tone="success">↑ 1.2%</Badge>
              </InlineStack>
            </BlockStack>
          </Card>
        </Layout.Section>
        <Layout.Section variant="oneThird">
          <Card>
            <BlockStack gap="200">
              <Text as="h3" variant="headingSm" color="subdued">Maintenance Alerts</Text>
              <InlineStack blockAlign="center" gap="200">
                <Text as="p" variant="heading3xl">1</Text>
                <Badge tone="critical">Action req</Badge>
              </InlineStack>
            </BlockStack>
          </Card>
        </Layout.Section>

        <Layout.Section>
          <Card padding="0">
            <Box padding="400" paddingBottom="0">
              <Text as="h3" variant="headingSm">Vehicle Status</Text>
            </Box>
            <IndexTable
              resourceName={resourceName}
              itemCount={fleet.length}
              selectedItemsCount={
                allResourcesSelected ? 'All' : selectedResources.length
              }
              onSelectionChange={handleSelectionChange}
              headings={[
                {title: 'Registration'},
                {title: 'Assigned Driver'},
                {title: 'Status'},
                {title: 'Current Location'},
                {title: 'ETA', alignment: 'end'},
              ]}
            >
              {rowMarkup}
            </IndexTable>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}
