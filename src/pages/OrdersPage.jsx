import { useState } from 'react';
import { useCallback } from 'react';
import { 
  Page, Layout, Card, IndexTable, Text, Badge, useIndexResourceState, Box,
  InlineStack, Button, Modal, FormLayout, Select
} from '@shopify/polaris';
import { EditIcon, XIcon } from '@shopify/polaris-icons';

export default function OrdersPage() {
  const [orders, setOrders] = useState([
    { id: '1051', customer: 'Alice Johnson', date: 'Today, 10:45 AM', total: '₹12,450.00', paymentStatus: 'Paid', fulfillmentStatus: 'Unfulfilled' },
    { id: '1050', customer: 'Bob Smith', date: 'Today, 9:20 AM', total: '₹4,300.00', paymentStatus: 'Pending', fulfillmentStatus: 'Unfulfilled' },
    { id: '1049', customer: 'Charlie Davis', date: 'Yesterday', total: '₹8,900.00', paymentStatus: 'Paid', fulfillmentStatus: 'Fulfilled' },
    { id: '1048', customer: 'Diana Prince', date: 'Yesterday', total: '₹2,100.00', paymentStatus: 'Paid', fulfillmentStatus: 'Fulfilled' },
    { id: '1047', customer: 'Evan Wright', date: 'Jun 24, 2026', total: '₹15,600.00', paymentStatus: 'Refunded', fulfillmentStatus: 'Returned' },
    { id: '1046', customer: 'Fiona Gallagher', date: 'Jun 24, 2026', total: '₹950.00', paymentStatus: 'Paid', fulfillmentStatus: 'Fulfilled' },
    { id: '1045', customer: 'George Harrison', date: 'Jun 23, 2026', total: '₹5,600.00', paymentStatus: 'Paid', fulfillmentStatus: 'Fulfilled' },
    { id: '1044', customer: 'Hannah Abbott', date: 'Jun 23, 2026', total: '₹1,200.00', paymentStatus: 'Pending', fulfillmentStatus: 'Unfulfilled' },
  ]);

  const resourceName = {
    singular: 'order',
    plural: 'orders',
  };

  const {selectedResources, allResourcesSelected, handleSelectionChange} =
    useIndexResourceState(orders);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editId, setEditId] = useState('');
  const [editPaymentStatus, setEditPaymentStatus] = useState('');
  const [editFulfillmentStatus, setEditFulfillmentStatus] = useState('');

  const toggleEditModal = useCallback(() => setIsEditModalOpen((open) => !open), []);

  const openEditModal = useCallback((order) => {
    setEditId(order.id);
    setEditPaymentStatus(order.paymentStatus);
    setEditFulfillmentStatus(order.fulfillmentStatus);
    toggleEditModal();
  }, [toggleEditModal]);

  const handleEditSave = useCallback(() => {
    setOrders(orders.map(o => 
      o.id === editId ? { ...o, paymentStatus: editPaymentStatus, fulfillmentStatus: editFulfillmentStatus } : o
    ));
    toggleEditModal();
  }, [editId, editPaymentStatus, editFulfillmentStatus, orders, toggleEditModal]);

  const handleCancel = useCallback((id) => {
    setOrders(orders.map(o => o.id === id ? { ...o, paymentStatus: 'Refunded', fulfillmentStatus: 'Cancelled' } : o));
  }, [orders]);

  const handleBulkCancel = useCallback(() => {
    setOrders(orders.map(o => selectedResources.includes(o.id) ? { ...o, paymentStatus: 'Refunded', fulfillmentStatus: 'Cancelled' } : o));
    handleSelectionChange('all', false);
  }, [orders, selectedResources, handleSelectionChange]);

  const rowMarkup = orders.map(
    (order, index) => {
      const isCancelled = order.fulfillmentStatus === 'Cancelled';
      return (
        <IndexTable.Row
          id={order.id}
          key={order.id}
          selected={selectedResources.includes(order.id)}
          position={index}
        >
          <IndexTable.Cell>
            <Text variant="bodyMd" fontWeight="bold" as="span" textDecorationLine={isCancelled ? 'line-through' : undefined}>
              #{order.id}
            </Text>
          </IndexTable.Cell>
          <IndexTable.Cell><span style={{ textDecoration: isCancelled ? 'line-through' : 'none' }}>{order.date}</span></IndexTable.Cell>
          <IndexTable.Cell><span style={{ textDecoration: isCancelled ? 'line-through' : 'none' }}>{order.customer}</span></IndexTable.Cell>
          <IndexTable.Cell>
            <Text as="span" alignment="end" numeric textDecorationLine={isCancelled ? 'line-through' : undefined}>
              {order.total}
            </Text>
          </IndexTable.Cell>
          <IndexTable.Cell>
            <Badge tone={
              isCancelled ? 'critical' :
              order.paymentStatus === 'Paid' ? 'success' : 
              order.paymentStatus === 'Refunded' ? 'critical' : 'warning'
            }>
              {order.paymentStatus}
            </Badge>
          </IndexTable.Cell>
          <IndexTable.Cell>
            <Badge tone={
              order.fulfillmentStatus === 'Fulfilled' ? 'success' : 
              order.fulfillmentStatus === 'Returned' || isCancelled ? 'critical' : undefined
            }>
              {order.fulfillmentStatus}
            </Badge>
          </IndexTable.Cell>
          <IndexTable.Cell>
            <InlineStack wrap={false} gap="200" align="end">
              <Button plain icon={EditIcon} onClick={() => openEditModal(order)} disabled={isCancelled} accessibilityLabel="Edit" />
              <Button plain icon={XIcon} onClick={() => handleCancel(order.id)} disabled={isCancelled} accessibilityLabel="Cancel Order" tone="critical" />
            </InlineStack>
          </IndexTable.Cell>
        </IndexTable.Row>
      );
    }
  );

  return (
    <Page
      title="Orders"
      subtitle="Manage and track all orders"
      primaryAction={{ content: 'Create order' }}
      secondaryActions={[{ content: 'Export' }]}
    >
      <Layout>
        <Layout.Section>
          <Card padding="0">
            <Box padding="400" paddingBottom="0">
              <Text as="h3" variant="headingSm">All Orders</Text>
            </Box>
            <IndexTable
              resourceName={resourceName}
              itemCount={orders.length}
              selectedItemsCount={
                allResourcesSelected ? 'All' : selectedResources.length
              }
              onSelectionChange={handleSelectionChange}
              headings={[
                {title: 'Order'},
                {title: 'Date'},
                {title: 'Customer'},
                {title: 'Total', alignment: 'end'},
                {title: 'Payment status'},
                {title: 'Fulfillment status'},
                {title: 'Actions', alignment: 'end'},
              ]}
              promotedBulkActions={[
                {
                  content: 'Mark as fulfilled',
                  onAction: () => console.log('Fulfilling...'),
                },
                {
                  content: 'Cancel Orders',
                  onAction: handleBulkCancel,
                },
              ]}
            >
              {rowMarkup}
            </IndexTable>
          </Card>
        </Layout.Section>
      </Layout>

      <Modal
        open={isEditModalOpen} onClose={toggleEditModal} title="Edit Order Status"
        primaryAction={{ content: 'Save Changes', onAction: handleEditSave }}
        secondaryActions={[{ content: 'Close', onAction: toggleEditModal }]}
      >
        <Modal.Section>
          <FormLayout>
            <Select
              label="Payment Status"
              options={[
                { label: 'Pending', value: 'Pending' },
                { label: 'Paid', value: 'Paid' },
                { label: 'Refunded', value: 'Refunded' },
              ]}
              value={editPaymentStatus}
              onChange={setEditPaymentStatus}
            />
            <Select
              label="Fulfillment Status"
              options={[
                { label: 'Unfulfilled', value: 'Unfulfilled' },
                { label: 'Fulfilled', value: 'Fulfilled' },
                { label: 'Returned', value: 'Returned' },
                { label: 'Cancelled', value: 'Cancelled' },
              ]}
              value={editFulfillmentStatus}
              onChange={setEditFulfillmentStatus}
            />
          </FormLayout>
        </Modal.Section>
      </Modal>

    </Page>
  );
}
