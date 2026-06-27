import { useState, useCallback } from 'react';
import { 
  Page, Layout, Card, IndexTable, Text, Badge, useIndexResourceState, Box, BlockStack, InlineStack,
  Button, Modal, FormLayout, TextField, Select
} from '@shopify/polaris';
import { EditIcon, ArchiveIcon } from '@shopify/polaris-icons';

export default function PurchasePage() {
  const [purchaseOrders, setPurchaseOrders] = useState([
    { id: 'PO-9912', supplier: 'Fresh Farms Cooperative', date: 'Today, 08:00 AM', items: 'Potato, Onion', total: '₹45,200.00', status: 'Received' },
    { id: 'PO-9913', supplier: 'Metro Wholesale', date: 'Today, 10:30 AM', items: 'Packaging Boxes', total: '₹12,500.00', status: 'Ordered' },
    { id: 'PO-9914', supplier: 'City Packaging Ltd', date: 'Yesterday', items: 'Tape, Labels', total: '₹8,000.00', status: 'Delayed' },
    { id: 'PO-9915', supplier: 'Green Valley Produce', date: 'Jun 24, 2026', items: 'Tomato, Cabbage', total: '₹22,100.00', status: 'Draft' },
  ]);

  const resourceName = { singular: 'purchase order', plural: 'purchase orders' };
  const {selectedResources, allResourcesSelected, handleSelectionChange} = useIndexResourceState(purchaseOrders);

  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Add Form state
  const [addSupplier, setAddSupplier] = useState('Fresh Farms Cooperative');
  const [addItems, setAddItems] = useState('');
  const [addTotal, setAddTotal] = useState('');
  
  // Edit Form state
  const [editId, setEditId] = useState('');
  const [editSupplier, setEditSupplier] = useState('');
  const [editItems, setEditItems] = useState('');
  const [editTotal, setEditTotal] = useState('');
  const [editStatus, setEditStatus] = useState('');

  // Toggles
  const toggleAddModal = useCallback(() => setIsAddModalOpen((open) => !open), []);
  const toggleEditModal = useCallback(() => setIsEditModalOpen((open) => !open), []);

  const handleAddSubmit = useCallback(() => {
    if (!addItems || !addTotal) return;
    const newPO = {
      id: `PO-${Math.floor(Math.random() * 10000) + 10000}`,
      supplier: addSupplier,
      date: 'Just now',
      items: addItems,
      total: `₹${addTotal}.00`,
      status: 'Received'
    };
    setPurchaseOrders([newPO, ...purchaseOrders]);
    setAddItems('');
    setAddTotal('');
    toggleAddModal();
  }, [addSupplier, addItems, addTotal, purchaseOrders, toggleAddModal]);

  const openEditModal = useCallback((po) => {
    setEditId(po.id);
    setEditSupplier(po.supplier);
    setEditItems(po.items);
    setEditTotal(po.total.replace('₹', '').replace('.00', '').replace(',', ''));
    setEditStatus(po.status);
    toggleEditModal();
  }, [toggleEditModal]);

  const handleEditSubmit = useCallback(() => {
    setPurchaseOrders(purchaseOrders.map(p => 
      p.id === editId ? { 
        ...p, supplier: editSupplier, items: editItems, total: `₹${parseFloat(editTotal).toLocaleString()}.00`, status: editStatus 
      } : p
    ));
    toggleEditModal();
  }, [editId, editSupplier, editItems, editTotal, editStatus, purchaseOrders, toggleEditModal]);

  const handleArchive = useCallback((id) => {
    setPurchaseOrders(purchaseOrders.map(p => p.id === id ? { ...p, status: 'Archived' } : p));
  }, [purchaseOrders]);

  const rowMarkup = purchaseOrders.map(
    (po, index) => {
      const isArchived = po.status === 'Archived';
      return (
        <IndexTable.Row id={po.id} key={po.id} selected={selectedResources.includes(po.id)} position={index}>
          <IndexTable.Cell>
            <Text variant="bodyMd" fontWeight="bold" as="span" textDecorationLine={isArchived ? 'line-through' : undefined}>#{po.id}</Text>
          </IndexTable.Cell>
          <IndexTable.Cell><span style={{ textDecoration: isArchived ? 'line-through' : 'none' }}>{po.date}</span></IndexTable.Cell>
          <IndexTable.Cell><span style={{ textDecoration: isArchived ? 'line-through' : 'none' }}>{po.supplier}</span></IndexTable.Cell>
          <IndexTable.Cell>
            <span style={{ textDecoration: isArchived ? 'line-through' : 'none' }}>{po.items}</span>
          </IndexTable.Cell>
          <IndexTable.Cell>
            <Text as="span" alignment="end" numeric textDecorationLine={isArchived ? 'line-through' : undefined}>{po.total}</Text>
          </IndexTable.Cell>
          <IndexTable.Cell>
            <Badge tone={isArchived ? 'critical' : po.status === 'Received' ? 'success' : po.status === 'Delayed' ? 'critical' : po.status === 'Ordered' ? 'info' : undefined}>
              {po.status}
            </Badge>
          </IndexTable.Cell>
          <IndexTable.Cell>
            <InlineStack wrap={false} gap="200" align="end">
              <Button plain icon={EditIcon} onClick={() => openEditModal(po)} disabled={isArchived} accessibilityLabel="Edit" />
              <Button plain icon={ArchiveIcon} onClick={() => handleArchive(po.id)} disabled={isArchived} accessibilityLabel="Archive" tone="critical" />
            </InlineStack>
          </IndexTable.Cell>
        </IndexTable.Row>
      );
    }
  );

  const activePOs = purchaseOrders.filter(p => p.status !== 'Archived');

  return (
    <Page
      title="Purchase Orders (Sub-vendors)"
      subtitle="Track raw materials bought from farmers and suppliers"
      primaryAction={{ content: 'Record Purchase', onAction: toggleAddModal }}
    >
      <Layout>
        <Layout.Section variant="oneHalf">
          <Card>
            <BlockStack gap="200">
              <Text as="h3" variant="headingSm" color="subdued">Active Purchases</Text>
              <Text as="p" variant="heading3xl">{activePOs.length}</Text>
            </BlockStack>
          </Card>
        </Layout.Section>

        <Layout.Section>
          <Card padding="0">
            <Box padding="400" paddingBottom="0">
              <Text as="h3" variant="headingSm">All Purchase Orders</Text>
            </Box>
            <IndexTable
              resourceName={resourceName}
              itemCount={purchaseOrders.length}
              selectedItemsCount={allResourcesSelected ? 'All' : selectedResources.length}
              onSelectionChange={handleSelectionChange}
              headings={[
                {title: 'PO Number'},
                {title: 'Expected Date'},
                {title: 'Supplier (Sub-vendor)'},
                {title: 'Vegetables / Items'},
                {title: 'Total Cost', alignment: 'end'},
                {title: 'Status'},
                {title: 'Actions', alignment: 'end'}
              ]}
            >
              {rowMarkup}
            </IndexTable>
          </Card>
        </Layout.Section>
      </Layout>

      {/* Add Modal */}
      <Modal open={isAddModalOpen} onClose={toggleAddModal} title="Record New Purchase" primaryAction={{ content: 'Save Purchase', onAction: handleAddSubmit }} secondaryActions={[{ content: 'Cancel', onAction: toggleAddModal }]}>
        <Modal.Section>
          <FormLayout>
            <Select label="Select Supplier / Farmer" options={['Fresh Farms Cooperative', 'Metro Wholesale', 'Green Valley Produce', 'Local Farmer (Cash)']} value={addSupplier} onChange={setAddSupplier} />
            <TextField label="Vegetables Purchased" value={addItems} onChange={setAddItems} placeholder="e.g. 50kg Potato, 20kg Onion" autoComplete="off" />
            <TextField label="Total Amount Paid (₹)" type="number" value={addTotal} onChange={setAddTotal} autoComplete="off" />
          </FormLayout>
        </Modal.Section>
      </Modal>

      {/* Edit Modal */}
      <Modal open={isEditModalOpen} onClose={toggleEditModal} title="Edit Purchase Order" primaryAction={{ content: 'Save Changes', onAction: handleEditSubmit }} secondaryActions={[{ content: 'Cancel', onAction: toggleEditModal }]}>
        <Modal.Section>
          <FormLayout>
            <Select label="Supplier" options={['Fresh Farms Cooperative', 'Metro Wholesale', 'Green Valley Produce', 'Local Farmer (Cash)']} value={editSupplier} onChange={setEditSupplier} />
            <TextField label="Vegetables Purchased" value={editItems} onChange={setEditItems} autoComplete="off" />
            <TextField label="Total Amount (₹)" type="number" value={editTotal} onChange={setEditTotal} autoComplete="off" />
            <Select label="Status" options={['Draft', 'Ordered', 'Received', 'Delayed', 'Archived']} value={editStatus} onChange={setEditStatus} />
          </FormLayout>
        </Modal.Section>
      </Modal>

    </Page>
  );
}
