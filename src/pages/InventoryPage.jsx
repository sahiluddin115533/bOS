import { useState, useCallback } from 'react';
import { 
  Page, Layout, Card, IndexTable, Text, Badge, useIndexResourceState, Box, BlockStack, InlineStack,
  Button, Modal, FormLayout, TextField, Select
} from '@shopify/polaris';
import { EditIcon, ArchiveIcon } from '@shopify/polaris-icons';

export default function InventoryPage() {
  const [inventory, setInventory] = useState([
    { id: 'SKU-001', name: 'Potato', category: 'Root Vegetable', stock: 3200, unit: 'kg', price: '₹22.00', location: 'Tegharia WH', status: 'In Stock' },
    { id: 'SKU-002', name: 'Onion', category: 'Bulb Vegetable', stock: 2800, unit: 'kg', price: '₹35.00', location: 'Tegharia WH', status: 'In Stock' },
    { id: 'SKU-003', name: 'Tomato', category: 'Fruit Vegetable', stock: 2100, unit: 'kg', price: '₹45.00', location: 'Golabari WH', status: 'In Stock' },
    { id: 'SKU-004', name: 'Cabbage', category: 'Leafy Green', stock: 1800, unit: 'kg', price: '₹28.00', location: 'Tegharia WH', status: 'In Stock' },
    { id: 'SKU-006', name: 'Green Chilli', category: 'Spice', stock: 180, unit: 'kg', price: '₹65.00', location: 'Tegharia WH', status: 'Low Stock' },
    { id: 'SKU-009', name: 'Brinjal', category: 'Fruit Vegetable', stock: 85, unit: 'kg', price: '₹32.00', location: 'Tegharia WH', status: 'Out of Stock' },
  ]);

  const resourceName = { singular: 'product', plural: 'products' };

  const {selectedResources, allResourcesSelected, handleSelectionChange} = useIndexResourceState(inventory);

  // Edit Modal State
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editId, setEditId] = useState('');
  const [editName, setEditName] = useState('');
  const [editStock, setEditStock] = useState('');
  const [editPrice, setEditPrice] = useState('');
  const [editLocation, setEditLocation] = useState('');
  const [editCategory, setEditCategory] = useState('');
  const [editUnit, setEditUnit] = useState('kg');

  // Add Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [addName, setAddName] = useState('');
  const [addStock, setAddStock] = useState('');
  const [addPrice, setAddPrice] = useState('');
  const [addLocation, setAddLocation] = useState('Tegharia WH');
  const [addCategory, setAddCategory] = useState('Root Vegetable');
  const [addUnit, setAddUnit] = useState('kg');

  const toggleEditModal = useCallback(() => setIsEditModalOpen((open) => !open), []);
  const toggleAddModal = useCallback(() => setIsAddModalOpen((open) => !open), []);

  const openEditModal = useCallback((product) => {
    setEditId(product.id);
    setEditName(product.name);
    setEditStock(product.stock.toString());
    setEditPrice(product.price.replace('₹', ''));
    setEditLocation(product.location);
    setEditCategory(product.category);
    setEditUnit(product.unit);
    toggleEditModal();
  }, [toggleEditModal]);

  const handleEditSave = useCallback(() => {
    setInventory(inventory.map(p => 
      p.id === editId ? { 
        ...p, name: editName, stock: parseInt(editStock), price: `₹${editPrice}`, 
        location: editLocation, category: editCategory, unit: editUnit,
        status: parseInt(editStock) === 0 ? 'Out of Stock' : (parseInt(editStock) < 200 ? 'Low Stock' : 'In Stock')
      } : p
    ));
    toggleEditModal();
  }, [editId, editName, editStock, editPrice, editLocation, editCategory, editUnit, inventory, toggleEditModal]);

  const handleAddSave = useCallback(() => {
    if (!addName || !addStock || !addPrice) return;
    
    const newProduct = {
      id: `SKU-0${inventory.length + 10}`,
      name: addName,
      category: addCategory,
      stock: parseInt(addStock),
      unit: addUnit,
      price: `₹${addPrice}.00`,
      location: addLocation,
      status: parseInt(addStock) === 0 ? 'Out of Stock' : (parseInt(addStock) < 200 ? 'Low Stock' : 'In Stock')
    };
    
    setInventory([newProduct, ...inventory]);
    setAddName('');
    setAddStock('');
    setAddPrice('');
    toggleAddModal();
  }, [addName, addCategory, addStock, addUnit, addPrice, addLocation, inventory, toggleAddModal]);

  const handleArchive = useCallback((id) => {
    setInventory(inventory.map(p => p.id === id ? { ...p, status: 'Archived' } : p));
  }, [inventory]);

  const handleBulkArchive = useCallback(() => {
    setInventory(inventory.map(p => selectedResources.includes(p.id) ? { ...p, status: 'Archived' } : p));
    handleSelectionChange('all', false); // clear selection
  }, [inventory, selectedResources, handleSelectionChange]);

  const activeInventory = inventory.filter(p => p.status !== 'Archived');
  const lowStockCount = activeInventory.filter(p => p.status === 'Low Stock' || p.status === 'Out of Stock').length;

  const rowMarkup = inventory.map(
    (product, index) => {
      const isArchived = product.status === 'Archived';
      return (
        <IndexTable.Row
          id={product.id}
          key={product.id}
          selected={selectedResources.includes(product.id)}
          position={index}
        >
          <IndexTable.Cell>
            <BlockStack gap="100">
              <Text variant="bodyMd" fontWeight="bold" as="span" textDecorationLine={isArchived ? 'line-through' : undefined}>{product.name}</Text>
              <Text variant="bodySm" color="subdued" as="span">{product.id}</Text>
            </BlockStack>
          </IndexTable.Cell>
          <IndexTable.Cell>{product.category}</IndexTable.Cell>
          <IndexTable.Cell>
            <Text as="span" alignment="end" numeric textDecorationLine={isArchived ? 'line-through' : undefined}>
              {product.stock} {product.unit}
            </Text>
          </IndexTable.Cell>
          <IndexTable.Cell>
            <Badge tone={
              isArchived ? 'critical' :
              product.status === 'In Stock' ? 'success' : 
              product.status === 'Low Stock' ? 'warning' : 'critical'
            }>
              {product.status}
            </Badge>
          </IndexTable.Cell>
          <IndexTable.Cell>{product.location}</IndexTable.Cell>
          <IndexTable.Cell>
            <Text as="span" alignment="end" numeric textDecorationLine={isArchived ? 'line-through' : undefined}>{product.price}</Text>
          </IndexTable.Cell>
          <IndexTable.Cell>
            <InlineStack wrap={false} gap="200" align="end">
              <Button plain icon={EditIcon} onClick={() => openEditModal(product)} disabled={isArchived} accessibilityLabel="Edit" />
              <Button plain icon={ArchiveIcon} onClick={() => handleArchive(product.id)} disabled={isArchived} accessibilityLabel="Archive" tone="critical" />
            </InlineStack>
          </IndexTable.Cell>
        </IndexTable.Row>
      );
    }
  );

  return (
    <Page
      title="Inventory"
      subtitle="Real-time stock levels across all warehouses"
      primaryAction={{ content: 'Add product', onAction: toggleAddModal }}
    >
      <Layout>
        {/* KPI Cards */}
        <Layout.Section variant="oneThird">
          <Card>
            <BlockStack gap="200">
              <Text as="h3" variant="headingSm" color="subdued">Active SKUs</Text>
              <Text as="p" variant="heading3xl">{activeInventory.length}</Text>
            </BlockStack>
          </Card>
        </Layout.Section>
        <Layout.Section variant="oneThird">
          <Card>
            <BlockStack gap="200">
              <Text as="h3" variant="headingSm" color="subdued">Inventory Value</Text>
              <Text as="p" variant="heading3xl">₹12.4L</Text>
            </BlockStack>
          </Card>
        </Layout.Section>
        <Layout.Section variant="oneThird">
          <Card>
            <BlockStack gap="200">
              <Text as="h3" variant="headingSm" color="subdued">Low Stock Items</Text>
              <InlineStack blockAlign="center" gap="200">
                <Text as="p" variant="heading3xl" tone={lowStockCount > 0 ? "critical" : "success"}>{lowStockCount}</Text>
                {lowStockCount > 0 && <Badge tone="critical">Needs attention</Badge>}
              </InlineStack>
            </BlockStack>
          </Card>
        </Layout.Section>

        <Layout.Section>
          <Card padding="0">
            <Box padding="400" paddingBottom="0">
              <Text as="h3" variant="headingSm">All Products</Text>
            </Box>
            <IndexTable
              resourceName={resourceName}
              itemCount={inventory.length}
              selectedItemsCount={allResourcesSelected ? 'All' : selectedResources.length}
              onSelectionChange={handleSelectionChange}
              headings={[
                {title: 'Product'},
                {title: 'Category'},
                {title: 'Stock', alignment: 'end'},
                {title: 'Status'},
                {title: 'Location'},
                {title: 'Price', alignment: 'end'},
                {title: 'Actions', alignment: 'end'},
              ]}
              promotedBulkActions={[
                { content: 'Archive products', onAction: handleBulkArchive },
              ]}
            >
              {rowMarkup}
            </IndexTable>
          </Card>
        </Layout.Section>
      </Layout>
      
      {/* EDIT MODAL */}
      <Modal
        open={isEditModalOpen} onClose={toggleEditModal} title="Edit Product Details"
        primaryAction={{ content: 'Save Changes', onAction: handleEditSave }}
        secondaryActions={[{ content: 'Cancel', onAction: toggleEditModal }]}
      >
        <Modal.Section>
          <FormLayout>
            <TextField label="Product Name" value={editName} onChange={setEditName} autoComplete="off" />
            <FormLayout.Group>
              <Select label="Category" options={['Root Vegetable', 'Bulb Vegetable', 'Fruit Vegetable', 'Leafy Green', 'Spice']} value={editCategory} onChange={setEditCategory} />
              <Select label="Unit" options={['kg', 'pcs', 'box', 'bunch']} value={editUnit} onChange={setEditUnit} />
            </FormLayout.Group>
            <FormLayout.Group>
              <TextField label="Stock Quantity" type="number" value={editStock} onChange={setEditStock} autoComplete="off" />
              <TextField label="Selling Price (₹)" type="number" value={editPrice} onChange={setEditPrice} autoComplete="off" />
            </FormLayout.Group>
            <Select label="Location" options={['Tegharia WH', 'Golabari WH']} value={editLocation} onChange={setEditLocation} />
          </FormLayout>
        </Modal.Section>
      </Modal>

      {/* ADD MODAL */}
      <Modal
        open={isAddModalOpen} onClose={toggleAddModal} title="Add New Product"
        primaryAction={{ content: 'Add Product', onAction: handleAddSave }}
        secondaryActions={[{ content: 'Cancel', onAction: toggleAddModal }]}
      >
        <Modal.Section>
          <FormLayout>
            <TextField label="Product Name" value={addName} onChange={setAddName} autoComplete="off" placeholder="e.g. Ginger" />
            <FormLayout.Group>
              <Select label="Category" options={['Root Vegetable', 'Bulb Vegetable', 'Fruit Vegetable', 'Leafy Green', 'Spice']} value={addCategory} onChange={setAddCategory} />
              <Select label="Unit" options={['kg', 'pcs', 'box', 'bunch']} value={addUnit} onChange={setAddUnit} />
            </FormLayout.Group>
            <FormLayout.Group>
              <TextField label="Initial Stock" type="number" value={addStock} onChange={setAddStock} autoComplete="off" />
              <TextField label="Selling Price (₹)" type="number" value={addPrice} onChange={setAddPrice} autoComplete="off" />
            </FormLayout.Group>
            <Select label="Location" options={['Tegharia WH', 'Golabari WH']} value={addLocation} onChange={setAddLocation} />
          </FormLayout>
        </Modal.Section>
      </Modal>

    </Page>
  );
}
