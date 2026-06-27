import { useState } from 'react';
import { useCallback } from 'react';
import { 
  Page, Layout, Card, IndexTable, Text, Badge, useIndexResourceState, Box, BlockStack, InlineStack,
  Button, Modal, FormLayout, TextField
} from '@shopify/polaris';
import { EditIcon, ArchiveIcon } from '@shopify/polaris-icons';

export default function SuppliersPage() {
  const [suppliers] = useState([
    { id: 'SUP-001', name: 'Fresh Farms Cooperative', contact: 'Rahul Singh', email: 'rahul@freshfarms.in', status: 'Active', reliability: '98%', category: 'Farm' },
    { id: 'SUP-002', name: 'Metro Wholesale', contact: 'Anita Desai', email: 'orders@metro.in', status: 'Active', reliability: '95%', category: 'Wholesale' },
    { id: 'SUP-003', name: 'Green Valley Produce', contact: 'Mohammed Ali', email: 'm.ali@greenvalley.co', status: 'Inactive', reliability: '72%', category: 'Farm' },
    { id: 'SUP-004', name: 'City Packaging Ltd', contact: 'Priya Sharma', email: 'priya@citypack.com', status: 'Active', reliability: '99%', category: 'Packaging' },
  ]);

  const resourceName = {
    singular: 'supplier',
    plural: 'suppliers',
  };

  const {selectedResources, allResourcesSelected, handleSelectionChange} =
    useIndexResourceState(suppliers);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editId, setEditId] = useState('');
  const [editName, setEditName] = useState('');
  const [editContact, setEditContact] = useState('');
  const [editEmail, setEditEmail] = useState('');

  const toggleEditModal = useCallback(() => setIsEditModalOpen((open) => !open), []);

  const openEditModal = useCallback((supplier) => {
    setEditId(supplier.id);
    setEditName(supplier.name);
    setEditContact(supplier.contact);
    setEditEmail(supplier.email);
    toggleEditModal();
  }, [toggleEditModal]);

  const handleEditSave = useCallback(() => {
    setSuppliers(suppliers.map(s => 
      s.id === editId ? { ...s, name: editName, contact: editContact, email: editEmail } : s
    ));
    toggleEditModal();
  }, [editId, editName, editContact, editEmail, suppliers, toggleEditModal]);

  const handleArchive = useCallback((id) => {
    setSuppliers(suppliers.map(s => s.id === id ? { ...s, status: 'Archived' } : s));
  }, [suppliers]);

  const handleBulkArchive = useCallback(() => {
    setSuppliers(suppliers.map(s => selectedResources.includes(s.id) ? { ...s, status: 'Archived' } : s));
    handleSelectionChange('all', false);
  }, [suppliers, selectedResources, handleSelectionChange]);

  const activeSuppliers = suppliers.filter(s => s.status !== 'Archived');

  const rowMarkup = suppliers.map(
    (supplier, index) => {
      const isArchived = supplier.status === 'Archived';
      return (
        <IndexTable.Row
          id={supplier.id}
          key={supplier.id}
          selected={selectedResources.includes(supplier.id)}
          position={index}
        >
          <IndexTable.Cell>
            <BlockStack gap="100">
              <Text variant="bodyMd" fontWeight="bold" as="span" textDecorationLine={isArchived ? 'line-through' : undefined}>{supplier.name}</Text>
              <Text variant="bodySm" color="subdued" as="span">{supplier.id}</Text>
            </BlockStack>
          </IndexTable.Cell>
          <IndexTable.Cell>
            <Badge>{supplier.category}</Badge>
          </IndexTable.Cell>
          <IndexTable.Cell>
            <BlockStack gap="100">
              <Text variant="bodyMd" as="span" textDecorationLine={isArchived ? 'line-through' : undefined}>{supplier.contact}</Text>
              <Text variant="bodySm" color="subdued" as="span" textDecorationLine={isArchived ? 'line-through' : undefined}>{supplier.email}</Text>
            </BlockStack>
          </IndexTable.Cell>
          <IndexTable.Cell>
            <Badge tone={isArchived ? 'critical' : supplier.status === 'Active' ? 'success' : 'critical'}>
              {supplier.status}
            </Badge>
          </IndexTable.Cell>
          <IndexTable.Cell>
            <Text as="span" alignment="end" textDecorationLine={isArchived ? 'line-through' : undefined}>{supplier.reliability}</Text>
          </IndexTable.Cell>
          <IndexTable.Cell>
            <InlineStack wrap={false} gap="200" align="end">
              <Button plain icon={EditIcon} onClick={() => openEditModal(supplier)} disabled={isArchived} accessibilityLabel="Edit" />
              <Button plain icon={ArchiveIcon} onClick={() => handleArchive(supplier.id)} disabled={isArchived} accessibilityLabel="Archive" tone="critical" />
            </InlineStack>
          </IndexTable.Cell>
        </IndexTable.Row>
      );
    }
  );

  return (
    <Page
      title="Suppliers"
      subtitle="Manage vendor relationships and catalogs"
      primaryAction={{ content: 'Add supplier' }}
    >
      <Layout>
        {/* KPI Cards */}
        <Layout.Section variant="oneHalf">
          <Card>
            <BlockStack gap="200">
              <Text as="h3" variant="headingSm" color="subdued">Active Suppliers</Text>
              <Text as="p" variant="heading3xl">{activeSuppliers.length}</Text>
            </BlockStack>
          </Card>
        </Layout.Section>
        <Layout.Section variant="oneHalf">
          <Card>
            <BlockStack gap="200">
              <Text as="h3" variant="headingSm" color="subdued">Avg. Reliability Score</Text>
              <Text as="p" variant="heading3xl">94%</Text>
            </BlockStack>
          </Card>
        </Layout.Section>

        <Layout.Section>
          <Card padding="0">
            <Box padding="400" paddingBottom="0">
              <Text as="h3" variant="headingSm">All Suppliers</Text>
            </Box>
            <IndexTable
              resourceName={resourceName}
              itemCount={suppliers.length}
              selectedItemsCount={
                allResourcesSelected ? 'All' : selectedResources.length
              }
              onSelectionChange={handleSelectionChange}
              headings={[
                {title: 'Supplier'},
                {title: 'Category'},
                {title: 'Contact'},
                {title: 'Status'},
                {title: 'Reliability', alignment: 'end'},
                {title: 'Actions', alignment: 'end'},
              ]}
              promotedBulkActions={[
                {
                  content: 'Draft purchase order',
                  onAction: () => console.log('Drafting PO...'),
                },
                {
                  content: 'Archive Suppliers',
                  onAction: handleBulkArchive,
                },
              ]}
            >
              {rowMarkup}
            </IndexTable>
          </Card>
        </Layout.Section>
      </Layout>

      <Modal
        open={isEditModalOpen} onClose={toggleEditModal} title="Edit Supplier Details"
        primaryAction={{ content: 'Save Changes', onAction: handleEditSave }}
        secondaryActions={[{ content: 'Cancel', onAction: toggleEditModal }]}
      >
        <Modal.Section>
          <FormLayout>
            <TextField label="Supplier Name" value={editName} onChange={setEditName} autoComplete="off" />
            <TextField label="Contact Person" value={editContact} onChange={setEditContact} autoComplete="off" />
            <TextField label="Email Address" type="email" value={editEmail} onChange={setEditEmail} autoComplete="off" />
          </FormLayout>
        </Modal.Section>
      </Modal>
    </Page>
  );
}
