import { useState, useCallback, useMemo } from 'react';
import { 
  Page, Layout, Card, IndexTable, Badge, Text, Button, 
  InlineStack, BlockStack, Modal, FormLayout, TextField, Select,
  ActionList, Popover
} from '@shopify/polaris';
import { PlusIcon, ArrowUpIcon, ArrowDownIcon, WalletIcon, EditIcon, XIcon } from '@shopify/polaris-icons';

// Initial Wallets
const INITIAL_WALLETS = [
  { id: 'W-001', name: 'Main Cash Wallet', type: 'cash' },
  { id: 'W-002', name: 'Online Payments', type: 'bank' },
  { id: 'W-003', name: "Imran's Wallet", type: 'driver' },
  { id: 'W-004', name: "Sahil's Wallet", type: 'supplier' },
];

// Initial Transactions (assigned to different wallets)
const INITIAL_TRANSACTIONS = [
  { id: 'WTX-1001', walletId: 'W-002', date: 'Just now', description: 'Customer Payment via Razorpay', type: 'credit', amount: 50000, status: 'completed' },
  { id: 'WTX-1002', walletId: 'W-001', date: '2 hours ago', description: 'Cash collection from store', type: 'credit', amount: 15000, status: 'completed' },
  { id: 'WTX-1003', walletId: 'W-003', date: 'Yesterday', description: 'Fuel Allowance Transfer', type: 'credit', amount: 2500, status: 'completed' },
  { id: 'WTX-1004', walletId: 'W-004', date: 'Yesterday', description: 'Advance Payment', type: 'credit', amount: 10000, status: 'completed' },
  { id: 'WTX-1005', walletId: 'W-003', date: '3 days ago', description: 'Toll Expenses (Imran)', type: 'debit', amount: 320, status: 'pending' },
];

export default function WalletPage() {
  const [wallets, setWallets] = useState(INITIAL_WALLETS);
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  
  const [activeWalletId, setActiveWalletId] = useState(INITIAL_WALLETS[0].id);
  const activeWallet = wallets.find(w => w.id === activeWalletId) || wallets[0];

  // Modals state
  const [isTopupModalOpen, setIsTopupModalOpen] = useState(false);
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);
  const [isNewWalletModalOpen, setIsNewWalletModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [walletSelectorActive, setWalletSelectorActive] = useState(false);
  
  // Transaction Form state
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [transferTargetWalletId, setTransferTargetWalletId] = useState('');

  // Edit Form state
  const [editId, setEditId] = useState('');
  const [editAmount, setEditAmount] = useState('');
  const [editDescription, setEditDescription] = useState('');

  // New Wallet Form state
  const [newWalletName, setNewWalletName] = useState('');
  const [newWalletType, setNewWalletType] = useState('cash');

  // Derived state for the ACTIVE wallet
  const activeTransactions = useMemo(() => {
    return transactions.filter(t => t.walletId === activeWalletId);
  }, [transactions, activeWalletId]);

  const totalCredits = activeTransactions.filter(t => t.type === 'credit' && t.status !== 'voided').reduce((s, t) => s + t.amount, 0);
  const totalDebits = activeTransactions.filter(t => t.type === 'debit' && t.status !== 'voided').reduce((s, t) => s + t.amount, 0);
  const currentBalance = totalCredits - totalDebits;

  // Toggles
  const toggleTopupModal = useCallback(() => { setIsTopupModalOpen((open) => !open); setAmount(''); setDescription('Funds Added'); }, []);
  const toggleWithdrawModal = useCallback(() => { setIsWithdrawModalOpen((open) => !open); setAmount(''); setDescription('Funds Withdrawn'); }, []);
  const toggleTransferModal = useCallback(() => { setIsTransferModalOpen((open) => !open); setAmount(''); setTransferTargetWalletId(wallets.find(w => w.id !== activeWalletId)?.id || ''); }, [wallets, activeWalletId]);
  const toggleNewWalletModal = useCallback(() => { setIsNewWalletModalOpen((open) => !open); setNewWalletName(''); }, []);
  const toggleEditModal = useCallback(() => setIsEditModalOpen((open) => !open), []);
  const toggleWalletSelector = useCallback(() => setWalletSelectorActive((active) => !active), []);

  // Handlers
  const handleInternalTransfer = useCallback(() => {
    if (!amount || !transferTargetWalletId || transferTargetWalletId === activeWalletId) return;
    
    const parsedAmount = parseFloat(amount);
    const targetWallet = wallets.find(w => w.id === transferTargetWalletId);
    
    const debitTx = {
      id: `WTX-${Math.floor(Math.random() * 10000)}`,
      walletId: activeWalletId,
      date: 'Just now',
      description: `Transfer to ${targetWallet.name}`,
      type: 'debit',
      amount: parsedAmount,
      status: 'completed'
    };

    const creditTx = {
      id: `WTX-${Math.floor(Math.random() * 10000)}`,
      walletId: transferTargetWalletId,
      date: 'Just now',
      description: `Transfer from ${activeWallet.name}`,
      type: 'credit',
      amount: parsedAmount,
      status: 'completed'
    };

    setTransactions([debitTx, creditTx, ...transactions]);
    toggleTransferModal();
  }, [amount, transferTargetWalletId, activeWalletId, wallets, activeWallet.name, transactions, toggleTransferModal]);

  const handleTransaction = useCallback((type) => {
    if (!amount) return;
    
    const newTransaction = {
      id: `WTX-${Math.floor(Math.random() * 10000)}`,
      walletId: activeWalletId,
      date: 'Just now',
      description: description,
      type: type,
      amount: parseFloat(amount),
      status: 'completed'
    };

    setTransactions([newTransaction, ...transactions]);
    if (type === 'credit') toggleTopupModal();
    else toggleWithdrawModal();
  }, [amount, description, transactions, activeWalletId, toggleTopupModal, toggleWithdrawModal]);

  const openEditModal = useCallback((trx) => {
    setEditId(trx.id);
    setEditAmount(trx.amount.toString());
    setEditDescription(trx.description);
    toggleEditModal();
  }, [toggleEditModal]);

  const handleEditSave = useCallback(() => {
    if (!editAmount || !editDescription) return;
    setTransactions(transactions.map(t => 
      t.id === editId ? { ...t, amount: parseFloat(editAmount), description: editDescription } : t
    ));
    toggleEditModal();
  }, [editId, editAmount, editDescription, transactions, toggleEditModal]);

  const handleVoid = useCallback((id) => {
    setTransactions(transactions.map(t => 
      t.id === id ? { ...t, status: 'voided' } : t
    ));
  }, [transactions]);

  const handleCreateWallet = useCallback(() => {
    if (!newWalletName.trim()) return;
    
    const newWallet = {
      id: `W-00${wallets.length + 1}`,
      name: newWalletName,
      type: newWalletType
    };
    
    setWallets([...wallets, newWallet]);
    setActiveWalletId(newWallet.id);
    toggleNewWalletModal();
  }, [newWalletName, newWalletType, wallets, toggleNewWalletModal]);

  const rowMarkup = activeTransactions.map((trx, index) => {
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
        <IndexTable.Cell>
          <Text variant="bodyMd" fontWeight="bold" tone={isVoided ? 'subdued' : (trx.type === 'credit' ? 'success' : 'critical')} textDecorationLine={isVoided ? 'line-through' : undefined}>
            {trx.type === 'credit' ? '+' : '-'} ₹{trx.amount.toLocaleString()}
          </Text>
        </IndexTable.Cell>
        <IndexTable.Cell>
          <Badge tone={isVoided ? 'critical' : (trx.status === 'completed' ? 'success' : 'warning')}>
            {trx.status}
          </Badge>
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

  const walletSelectorActivator = (
    <Button disclosure onClick={toggleWalletSelector} icon={WalletIcon}>
      {activeWallet.name}
    </Button>
  );

  return (
    <Page
      title={activeWallet.name}
      subtitle={`Wallet Type: ${activeWallet.type.toUpperCase()}`}
      titleMetadata={
        <Popover active={walletSelectorActive} activator={walletSelectorActivator} onClose={toggleWalletSelector}>
          <ActionList
            actionRole="menuitem"
            items={wallets.map(w => ({
              content: w.name,
              active: w.id === activeWalletId,
              onAction: () => { setActiveWalletId(w.id); toggleWalletSelector(); }
            }))}
          />
          <div style={{ padding: '8px', borderTop: '1px solid var(--p-color-border)' }}>
            <Button plain icon={PlusIcon} onClick={() => { toggleWalletSelector(); toggleNewWalletModal(); }}>
              Create New Wallet
            </Button>
          </div>
        </Popover>
      }
      primaryAction={{ content: 'Top-up / Credit', icon: ArrowUpIcon, onAction: toggleTopupModal }}
      secondaryActions={[
        { content: 'Withdraw / Debit', icon: ArrowDownIcon, onAction: toggleWithdrawModal },
        { content: 'Internal Transfer', onAction: toggleTransferModal }
      ]}
    >
      <Layout>
        <Layout.Section>
          <InlineStack gap="400" wrap={false}>
            <div style={{ flex: 1 }}>
              <Card>
                <BlockStack gap="200">
                  <Text variant="headingSm" color="subdued">Available Balance</Text>
                  <Text variant="heading3xl" tone="info">₹{currentBalance.toLocaleString()}</Text>
                </BlockStack>
              </Card>
            </div>
            <div style={{ flex: 1 }}>
              <Card>
                <BlockStack gap="200">
                  <Text variant="headingSm" color="subdued">Total Credits</Text>
                  <Text variant="heading3xl" tone="success">₹{totalCredits.toLocaleString()}</Text>
                </BlockStack>
              </Card>
            </div>
            <div style={{ flex: 1 }}>
              <Card>
                <BlockStack gap="200">
                  <Text variant="headingSm" color="subdued">Total Debits</Text>
                  <Text variant="heading3xl" tone="critical">₹{totalDebits.toLocaleString()}</Text>
                </BlockStack>
              </Card>
            </div>
          </InlineStack>
        </Layout.Section>

        <Layout.Section>
          <Card padding="0">
            <IndexTable
              resourceName={{ singular: 'transaction', plural: 'transactions' }}
              itemCount={activeTransactions.length}
              headings={[
                { title: 'Transaction ID / Date' },
                { title: 'Description' },
                { title: 'Amount' },
                { title: 'Status' },
                { title: 'Actions', alignment: 'end' },
              ]}
              selectable={false}
              emptyState={
                <div style={{ padding: '3rem', textAlign: 'center' }}>
                  <Text variant="headingMd">No transactions yet</Text>
                  <Text color="subdued">Top-up this wallet to get started.</Text>
                </div>
              }
            >
              {rowMarkup}
            </IndexTable>
          </Card>
        </Layout.Section>
      </Layout>

      {/* Top-up Modal */}
      <Modal
        open={isTopupModalOpen} onClose={toggleTopupModal} title={`Add Funds to ${activeWallet.name}`}
        primaryAction={{ content: 'Add Funds', onAction: () => handleTransaction('credit') }}
        secondaryActions={[{ content: 'Cancel', onAction: toggleTopupModal }]}
      >
        <Modal.Section>
          <FormLayout>
            <TextField label="Amount to Add (₹)" type="number" value={amount} onChange={setAmount} autoComplete="off" />
            <TextField label="Description" value={description} onChange={setDescription} autoComplete="off" />
          </FormLayout>
        </Modal.Section>
      </Modal>

      <Modal
        open={isWithdrawModalOpen} onClose={toggleWithdrawModal} title={`Withdraw from ${activeWallet.name}`}
        primaryAction={{ content: 'Deduct Funds', onAction: () => handleTransaction('debit'), destructive: true }}
        secondaryActions={[{ content: 'Cancel', onAction: toggleWithdrawModal }]}
      >
        <Modal.Section>
          <FormLayout>
            <TextField label="Amount to Withdraw (₹)" type="number" value={amount} onChange={setAmount} autoComplete="off" />
            <TextField label="Description / Reason" value={description} onChange={setDescription} autoComplete="off" />
          </FormLayout>
        </Modal.Section>
      </Modal>

      {/* Internal Transfer Modal */}
      <Modal
        open={isTransferModalOpen} onClose={toggleTransferModal} title="Transfer Between Wallets"
        primaryAction={{ content: 'Complete Transfer', onAction: handleInternalTransfer }}
        secondaryActions={[{ content: 'Cancel', onAction: toggleTransferModal }]}
      >
        <Modal.Section>
          <FormLayout>
            <Select
              label="Transfer From"
              options={[{ label: `${activeWallet.name} (Current)`, value: activeWallet.id }]}
              value={activeWallet.id}
              disabled
            />
            <Select
              label="Transfer To"
              options={wallets.filter(w => w.id !== activeWallet.id).map(w => ({ label: w.name, value: w.id }))}
              value={transferTargetWalletId}
              onChange={setTransferTargetWalletId}
            />
            <TextField label="Amount to Transfer (₹)" type="number" value={amount} onChange={setAmount} autoComplete="off" />
          </FormLayout>
        </Modal.Section>
      </Modal>

      {/* New Wallet Modal */}
      <Modal
        open={isNewWalletModalOpen} onClose={toggleNewWalletModal} title="Create New Wallet"
        primaryAction={{ content: 'Create Wallet', onAction: handleCreateWallet }}
        secondaryActions={[{ content: 'Cancel', onAction: toggleNewWalletModal }]}
      >
        <Modal.Section>
          <FormLayout>
            <TextField label="Wallet Name" placeholder="e.g. Sahil's Wallet" value={newWalletName} onChange={setNewWalletName} autoComplete="off" />
            <Select
              label="Wallet Type"
              options={[
                { label: 'Cash Account', value: 'cash' },
                { label: 'Bank / Online Account', value: 'bank' },
                { label: 'Driver Ledger', value: 'driver' },
                { label: 'Supplier Ledger', value: 'supplier' }
              ]}
              value={newWalletType} onChange={setNewWalletType}
            />
          </FormLayout>
        </Modal.Section>
      </Modal>

      {/* Edit Transaction Modal */}
      <Modal
        open={isEditModalOpen} onClose={toggleEditModal} title="Edit Transaction"
        primaryAction={{ content: 'Save Changes', onAction: handleEditSave }}
        secondaryActions={[{ content: 'Cancel', onAction: toggleEditModal }]}
      >
        <Modal.Section>
          <FormLayout>
            <TextField label="Transaction Amount (₹)" type="number" value={editAmount} onChange={setEditAmount} autoComplete="off" />
            <TextField label="Description / Reason" value={editDescription} onChange={setEditDescription} autoComplete="off" />
          </FormLayout>
        </Modal.Section>
      </Modal>

    </Page>
  );
}
