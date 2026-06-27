import { useState, useCallback } from 'react';
import { 
  Page, Layout, Card, IndexTable, Badge, Text, Button, 
  InlineStack, BlockStack, Modal, FormLayout, TextField, Select
} from '@shopify/polaris';
import { PlusIcon, EditIcon, XIcon } from '@shopify/polaris-icons';

const INITIAL_TRANSACTIONS = [
  { id: 'TRX-9001', date: 'Today', description: 'Payment from Swiggy', type: 'income', amount: 32500, method: 'Online Payments', status: 'completed' },
  { id: 'TRX-9002', date: 'Today', description: 'Fuel Expense - WB26-1234', type: 'expense', amount: 1500, method: 'Main Cash Wallet', status: 'completed' },
  { id: 'TRX-9003', date: 'Yesterday', description: 'Payment to Green Valley Farms', type: 'expense', amount: 19600, method: 'Sahil\'s Wallet', status: 'completed' },
  { id: 'TRX-9004', date: 'Yesterday', description: 'Payment from Fresh Mart', type: 'income', amount: 41000, method: 'Online Payments', status: 'completed' },
  { id: 'TRX-9005', date: '2 days ago', description: 'Warehouse Rent', type: 'expense', amount: 25000, method: 'Main Cash Wallet', status: 'pending' },
];

export default function FinancePage() {
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  // Expense Form State
  const [expenseDesc, setExpenseDesc] = useState('');
  const [expenseAmount, setExpenseAmount] = useState('');
  const [expenseWallet, setExpenseWallet] = useState('Main Cash Wallet');

  // Edit Form state
  const [editId, setEditId] = useState('');
  const [editAmount, setEditAmount] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editWallet, setEditWallet] = useState('');

  const totalIncome = transactions.filter(t => t.type === 'income' && t.status !== 'voided').reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense' && t.status !== 'voided').reduce((s, t) => s + t.amount, 0);
  const balance = totalIncome - totalExpense;

  const toggleExpenseModal = useCallback(() => setIsExpenseModalOpen((open) => !open), []);
  const toggleEditModal = useCallback(() => setIsEditModalOpen((open) => !open), []);

  const handleAddExpense = useCallback(() => {
    if (!expenseDesc || !expenseAmount) return;
    
    const newExpense = {
      id: `TRX-${Math.floor(Math.random() * 10000)}`,
      date: 'Just now',
      description: expenseDesc,
      type: 'expense',
      amount: parseFloat(expenseAmount),
      method: expenseWallet,
      status: 'completed'
    };

    setTransactions([newExpense, ...transactions]);
    setExpenseDesc('');
    setExpenseAmount('');
    toggleExpenseModal();
  }, [expenseDesc, expenseAmount, expenseWallet, transactions, toggleExpenseModal]);

  const openEditModal = useCallback((trx) => {
    setEditId(trx.id);
    setEditAmount(trx.amount.toString());
    setEditDescription(trx.description);
    setEditWallet(trx.method);
    toggleEditModal();
  }, [toggleEditModal]);

  const handleEditSave = useCallback(() => {
    if (!editAmount || !editDescription) return;
    setTransactions(transactions.map(t => 
      t.id === editId ? { ...t, amount: parseFloat(editAmount), description: editDescription, method: editWallet } : t
    ));
    toggleEditModal();
  }, [editId, editAmount, editDescription, editWallet, transactions, toggleEditModal]);

  const handleVoid = useCallback((id) => {
    setTransactions(transactions.map(t => 
      t.id === id ? { ...t, status: 'voided' } : t
    ));
  }, [transactions]);

  const rowMarkup = transactions.map((trx, index) => {
    const isVoided = trx.status === 'voided';
    return (
      <IndexTable.Row id={trx.id} key={trx.id} position={index}>
        <IndexTable.Cell>
          <Text variant="bodyMd" fontWeight="bold" as="span" textDecorationLine={isVoided ? 'line-through' : undefined}>{trx.id}</Text>
          <Text variant="bodySm" color="subdued" as="p">{trx.date}</Text>
        </IndexTable.Cell>
        <IndexTable.Cell>
          <span style={{ textDecoration: isVoided ? 'line-through' : 'none' }}>{trx.description}</span>
        </IndexTable.Cell>
        <IndexTable.Cell>{trx.method}</IndexTable.Cell>
        <IndexTable.Cell>
          <Text variant="bodyMd" fontWeight="bold" tone={isVoided ? 'subdued' : (trx.type === 'income' ? 'success' : 'critical')} textDecorationLine={isVoided ? 'line-through' : undefined}>
            {trx.type === 'income' ? '+' : '-'} ₹{trx.amount.toLocaleString()}
          </Text>
        </IndexTable.Cell>
        <IndexTable.Cell>
          <Badge tone={isVoided ? 'critical' : (trx.status === 'completed' ? 'success' : 'warning')}>{trx.status}</Badge>
        </IndexTable.Cell>
        <IndexTable.Cell>
          <InlineStack wrap={false} gap="200" align="end">
            <Button plain icon={EditIcon} onClick={() => openEditModal(trx)} disabled={isVoided} accessibilityLabel="Edit" />
            <Button plain icon={XIcon} onClick={() => handleVoid(trx.id)} disabled={isVoided} accessibilityLabel="Void" tone="critical" />
          </InlineStack>
        </IndexTable.Cell>
      </IndexTable.Row>
    );
  });

  return (
    <Page
      title="Finance"
      subtitle="Income, expenses, and cash flow"
      primaryAction={{ content: 'Receive Payment', icon: PlusIcon }}
      secondaryActions={[{ content: 'Add Expense', onAction: toggleExpenseModal }]}
    >
      <Layout>
        <Layout.Section>
          <InlineStack gap="400" wrap={false}>
            <div style={{ flex: 1 }}>
              <Card>
                <BlockStack gap="200">
                  <Text variant="headingSm" color="subdued">Total Income</Text>
                  <Text variant="heading3xl" tone="success">₹{(totalIncome / 1000).toFixed(1)}K</Text>
                </BlockStack>
              </Card>
            </div>
            <div style={{ flex: 1 }}>
              <Card>
                <BlockStack gap="200">
                  <Text variant="headingSm" color="subdued">Total Expense</Text>
                  <Text variant="heading3xl" tone="critical">₹{(totalExpense / 1000).toFixed(1)}K</Text>
                </BlockStack>
              </Card>
            </div>
            <div style={{ flex: 1 }}>
              <Card>
                <BlockStack gap="200">
                  <Text variant="headingSm" color="subdued">Net Balance</Text>
                  <Text variant="heading3xl" tone={balance >= 0 ? 'info' : 'caution'}>₹{(balance / 1000).toFixed(1)}K</Text>
                </BlockStack>
              </Card>
            </div>
          </InlineStack>
        </Layout.Section>

        <Layout.Section>
          <Card padding="0">
            <IndexTable
              resourceName={{ singular: 'transaction', plural: 'transactions' }}
              itemCount={transactions.length}
              headings={[
                { title: 'ID / Date' },
                { title: 'Description' },
                { title: 'Method' },
                { title: 'Amount' },
                { title: 'Status' },
                { title: 'Actions', alignment: 'end' },
              ]}
              selectable={false}
            >
              {rowMarkup}
            </IndexTable>
          </Card>
        </Layout.Section>
      </Layout>

      <Modal
        open={isExpenseModalOpen}
        onClose={toggleExpenseModal}
        title="Add New Expense"
        primaryAction={{
          content: 'Save Expense',
          onAction: handleAddExpense,
        }}
        secondaryActions={[
          {
            content: 'Cancel',
            onAction: toggleExpenseModal,
          },
        ]}
      >
        <Modal.Section>
          <FormLayout>
            <TextField
              label="Description"
              value={expenseDesc}
              onChange={setExpenseDesc}
              autoComplete="off"
              placeholder="e.g. Fuel, Rent, Supplies"
            />
            <TextField
              label="Amount (₹)"
              type="number"
              value={expenseAmount}
              onChange={setExpenseAmount}
              autoComplete="off"
            />
            <Select
              label="Paid From Wallet"
              options={[
                { label: 'Main Cash Wallet', value: 'Main Cash Wallet' },
                { label: 'Online Payments', value: 'Online Payments' },
                { label: "Imran's Wallet", value: "Imran's Wallet" },
                { label: "Sahil's Wallet", value: "Sahil's Wallet" },
              ]}
              value={expenseWallet}
              onChange={setExpenseWallet}
            />
          </FormLayout>
        </Modal.Section>
      </Modal>

      <Modal
        open={isEditModalOpen} onClose={toggleEditModal} title="Edit Transaction"
        primaryAction={{ content: 'Save Changes', onAction: handleEditSave }}
        secondaryActions={[{ content: 'Cancel', onAction: toggleEditModal }]}
      >
        <Modal.Section>
          <FormLayout>
            <TextField label="Description" value={editDescription} onChange={setEditDescription} autoComplete="off" />
            <TextField label="Amount (₹)" type="number" value={editAmount} onChange={setEditAmount} autoComplete="off" />
            <Select
              label="Paid From Wallet"
              options={[
                { label: 'Main Cash Wallet', value: 'Main Cash Wallet' },
                { label: 'Online Payments', value: 'Online Payments' },
                { label: "Imran's Wallet", value: "Imran's Wallet" },
                { label: "Sahil's Wallet", value: "Sahil's Wallet" },
              ]}
              value={editWallet}
              onChange={setEditWallet}
            />
          </FormLayout>
        </Modal.Section>
      </Modal>

    </Page>
  );
}
