import { useState, useCallback } from 'react';
import { 
  Page, Layout, Card, IndexTable, Text, Badge, useIndexResourceState, Box, BlockStack, InlineStack,
  Button, Modal, FormLayout, TextField, ButtonGroup
} from '@shopify/polaris';
import { EditIcon, XIcon, PlusIcon, CalendarIcon } from '@shopify/polaris-icons';

const INITIAL_EMPLOYEES = [
  { id: 'EMP-001', name: 'Ravi Das', role: 'Driver', baseSalary: 600, attendance: { c1: 'present', c2: 'present', c3: null, c4: null }, employmentStatus: 'Active' },
  { id: 'EMP-002', name: 'Amit Mondal', role: 'Driver', baseSalary: 600, attendance: { c1: 'present', c2: 'absent', c3: null, c4: null }, employmentStatus: 'Active' },
  { id: 'EMP-003', name: 'Farhan Ali', role: 'Packing', baseSalary: 500, attendance: { c1: 'present', c2: 'present', c3: 'present', c4: null }, employmentStatus: 'Active' },
  { id: 'EMP-004', name: 'Raju Singh', role: 'Packing', baseSalary: 500, attendance: { c1: 'absent', c2: 'absent', c3: null, c4: null }, employmentStatus: 'Active' },
  { id: 'EMP-005', name: 'Neha Sharma', role: 'HR', baseSalary: 700, attendance: { c1: 'present', c2: 'present', c3: 'present', c4: 'present' }, employmentStatus: 'Active' },
];

export default function HrPage() {
  const [employees, setEmployees] = useState(INITIAL_EMPLOYEES);

  const {selectedResources, allResourcesSelected, handleSelectionChange} =
    useIndexResourceState(employees);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editId, setEditId] = useState('');
  const [editName, setEditName] = useState('');
  const [editRole, setEditRole] = useState('');
  const [editSalary, setEditSalary] = useState('');

  const toggleEditModal = useCallback(() => setIsEditModalOpen((open) => !open), []);

  const openEditModal = useCallback((emp) => {
    setEditId(emp.id);
    setEditName(emp.name);
    setEditRole(emp.role);
    setEditSalary(emp.baseSalary.toString());
    toggleEditModal();
  }, [toggleEditModal]);

  const handleEditSave = useCallback(() => {
    setEmployees(employees.map(e => 
      e.id === editId ? { ...e, name: editName, role: editRole, baseSalary: parseFloat(editSalary) } : e
    ));
    toggleEditModal();
  }, [editId, editName, editRole, editSalary, employees, toggleEditModal]);

  const handleTerminate = useCallback((id) => {
    setEmployees(employees.map(e => e.id === id ? { ...e, employmentStatus: 'Terminated' } : e));
  }, [employees]);

  // 4-Cycle Attendance Logic
  const toggleAttendance = useCallback((empId, cycle) => {
    setEmployees(prev => prev.map(emp => {
      if (emp.id !== empId) return emp;
      
      const currentStatus = emp.attendance[cycle];
      let newStatus = currentStatus === 'present' ? 'absent' : (currentStatus === 'absent' ? null : 'present');
      
      const newAttendance = { ...emp.attendance, [cycle]: newStatus };
      
      // Auto-carryover logic (C1 -> C2, C3 -> C4)
      if (cycle === 'c1' && newStatus !== null) newAttendance.c2 = newStatus;
      if (cycle === 'c3' && newStatus !== null) newAttendance.c4 = newStatus;
      
      return { ...emp, attendance: newAttendance };
    }));
  }, []);

  const activeEmployees = employees.filter(e => e.employmentStatus !== 'Terminated');

  const rowMarkup = employees.map(
    (emp, index) => {
      const isTerminated = emp.employmentStatus === 'Terminated';
      
      // Calculate present cycles
      const presentCount = Object.values(emp.attendance).filter(s => s === 'present').length;
      const earned = (emp.baseSalary / 2) * presentCount;

      // Color coding for shifts
      let shiftColor = 'neutral';
      if (presentCount === 1) shiftColor = 'warning'; // Yellow for 1 cycle
      if (presentCount === 2) shiftColor = 'success'; // Green for 2 cycles
      if (presentCount === 3) shiftColor = 'info';    // Blue for 3 cycles
      if (presentCount === 4) shiftColor = 'magic';   // Pink (magic is close) for 4 cycles

      return (
        <IndexTable.Row
          id={emp.id}
          key={emp.id}
          selected={selectedResources.includes(emp.id)}
          position={index}
        >
          <IndexTable.Cell>
            <BlockStack gap="100">
              <Text variant="bodyMd" fontWeight="bold" as="span" textDecorationLine={isTerminated ? 'line-through' : undefined}>{emp.name}</Text>
              <Text variant="bodySm" color="subdued" as="span">{emp.id}</Text>
            </BlockStack>
          </IndexTable.Cell>
          <IndexTable.Cell>
            <Text as="span" textDecorationLine={isTerminated ? 'line-through' : undefined}>{emp.role}</Text>
          </IndexTable.Cell>
          
          <IndexTable.Cell>
            <ButtonGroup segmented>
              {['c1', 'c2', 'c3', 'c4'].map((c, i) => (
                <Button 
                  key={c}
                  size="micro" 
                  disabled={isTerminated}
                  pressed={emp.attendance[c] !== null}
                  tone={emp.attendance[c] === 'present' ? 'success' : (emp.attendance[c] === 'absent' ? 'critical' : undefined)}
                  onClick={() => toggleAttendance(emp.id, c)}
                >
                  {c.toUpperCase()}
                </Button>
              ))}
            </ButtonGroup>
          </IndexTable.Cell>

          <IndexTable.Cell>
            <Badge tone={presentCount === 0 && !isTerminated ? 'critical' : shiftColor}>
              {presentCount} Cycles
            </Badge>
          </IndexTable.Cell>

          <IndexTable.Cell>
            <Text as="span" alignment="end" numeric textDecorationLine={isTerminated ? 'line-through' : undefined}>
              ₹{emp.baseSalary}/day
            </Text>
          </IndexTable.Cell>

          <IndexTable.Cell>
            <Text variant="bodyMd" fontWeight="bold" as="span" alignment="end" numeric tone="success" textDecorationLine={isTerminated ? 'line-through' : undefined}>
              ₹{earned}
            </Text>
          </IndexTable.Cell>

          <IndexTable.Cell>
            <InlineStack wrap={false} gap="200" align="end">
              <Button plain icon={EditIcon} onClick={() => openEditModal(emp)} disabled={isTerminated} accessibilityLabel="Edit" />
              <Button plain icon={XIcon} onClick={() => handleTerminate(emp.id)} disabled={isTerminated} accessibilityLabel="Terminate" tone="critical" />
            </InlineStack>
          </IndexTable.Cell>
        </IndexTable.Row>
      );
    }
  );

  return (
    <Page
      title="HR & 4-Cycle Attendance"
      subtitle="Shift tracking: 6-12 (C1), 12-18 (C2), 18-24 (C3), 0-6 (C4)"
      primaryAction={{ content: 'Add Employee', icon: PlusIcon }}
      secondaryActions={[{ content: 'Print Daily Ledger', icon: CalendarIcon }]}
    >
      <Layout>
        {/* KPI Cards */}
        <Layout.Section variant="oneThird">
          <Card>
            <BlockStack gap="200">
              <Text as="h3" variant="headingSm" color="subdued">Active Employees</Text>
              <Text as="p" variant="heading3xl">{activeEmployees.length}</Text>
            </BlockStack>
          </Card>
        </Layout.Section>
        <Layout.Section variant="oneThird">
          <Card>
            <BlockStack gap="200">
              <Text as="h3" variant="headingSm" color="subdued">Total Payroll Today</Text>
              <Text as="p" variant="heading3xl" tone="success">
                ₹{activeEmployees.reduce((sum, emp) => sum + ((emp.baseSalary / 2) * Object.values(emp.attendance).filter(s => s === 'present').length), 0)}
              </Text>
            </BlockStack>
          </Card>
        </Layout.Section>
        <Layout.Section variant="oneThird">
          <Card>
            <BlockStack gap="200">
              <Text as="h3" variant="headingSm" color="subdued">Overtime Active (C3/C4)</Text>
              <Text as="p" variant="heading3xl" tone="info">
                {activeEmployees.filter(e => e.attendance.c3 === 'present' || e.attendance.c4 === 'present').length}
              </Text>
            </BlockStack>
          </Card>
        </Layout.Section>

        <Layout.Section>
          <Card padding="0">
            <Box padding="400" paddingBottom="0">
              <Text as="h3" variant="headingSm">Daily Attendance Ledger</Text>
            </Box>
            <IndexTable
              resourceName={{ singular: 'employee', plural: 'employees' }}
              itemCount={employees.length}
              selectedItemsCount={
                allResourcesSelected ? 'All' : selectedResources.length
              }
              onSelectionChange={handleSelectionChange}
              headings={[
                {title: 'Employee'},
                {title: 'Role'},
                {title: 'Shift Cycles (C1-C4)'},
                {title: 'Total Present'},
                {title: 'Base/Day', alignment: 'end'},
                {title: 'Earned Today', alignment: 'end'},
                {title: 'Actions', alignment: 'end'},
              ]}
              promotedBulkActions={[
                { content: 'Mark Full Day', onAction: () => console.log('Bulk present') },
                { content: 'Terminate Employees', onAction: () => console.log('Bulk terminate') },
              ]}
            >
              {rowMarkup}
            </IndexTable>
          </Card>
        </Layout.Section>
      </Layout>

      <Modal
        open={isEditModalOpen} onClose={toggleEditModal} title="Edit Employee Details"
        primaryAction={{ content: 'Save Changes', onAction: handleEditSave }}
        secondaryActions={[{ content: 'Cancel', onAction: toggleEditModal }]}
      >
        <Modal.Section>
          <FormLayout>
            <TextField label="Employee Name" value={editName} onChange={setEditName} autoComplete="off" />
            <TextField label="Role" value={editRole} onChange={setEditRole} autoComplete="off" />
            <TextField label="Base Daily Salary (₹)" type="number" value={editSalary} onChange={setEditSalary} autoComplete="off" />
          </FormLayout>
        </Modal.Section>
      </Modal>

    </Page>
  );
}
