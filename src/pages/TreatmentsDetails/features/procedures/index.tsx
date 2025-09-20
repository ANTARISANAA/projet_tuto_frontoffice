import { Button, Table, Tag } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useAsync } from 'react-async-states';
import { LoadingPage } from '../../../../core/components/Loading';
import { useModal } from '../../../../core/modals';
import { formatDate } from '../../../../utils';
import { LOCAL_CURRENCY } from '../../../../utils/constants';
import { treatmentProceduresSource } from '../../data/producers';
import TableActions from './TableActions';
import { AddProcedureModal } from './components/AddProcedure';

// --- Types ---
export interface Procedure {
  id: string;
  treatment_plan: string;
  ccam_code: string;
  name: string;
  description: string;
  tooth_numbers: string[];
  quadrant: string;
  status: 'PLANNED' | 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';
  sequence_order: number;
  planned_date: string;
  scheduled_date: string | null;
  completed_date: string | null;
  estimated_cost: string;
  actual_cost: string | null;
  anesthesia_type: string;
  medications_required: string[];
  contraindications: string[];
  notes: string;
  post_procedure_instructions: string;
  cabinet: string;
}

// --- Status Mapping ---
const procedureStatusMap: Record<
  Procedure['status'],
  { color: string; label: string }
> = {
  PLANNED: { color: 'blue', label: 'Planned' },
  SCHEDULED: { color: 'orange', label: 'Scheduled' },
  COMPLETED: { color: 'green', label: 'Completed' },
  CANCELLED: { color: 'red', label: 'Cancelled' },
};

// --- Table Columns ---
const procedureColumns = [
  {
    title: 'Order',
    dataIndex: 'sequence_order',
    key: 'sequence_order',
  },
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Tooth',
    dataIndex: 'tooth_numbers',
    key: 'tooth_numbers',
    render: (tooth_numbers: string[]) =>
      tooth_numbers.length > 0 ? tooth_numbers.join(', ') : '-',
  },
  {
    title: 'Quadrant',
    dataIndex: 'quadrant',
    key: 'quadrant',
  },
  {
    title: 'Planned Date',
    dataIndex: 'planned_date',
    key: 'planned_date',
    render: (date: string) => formatDate(date),
  },
  {
    title: 'Scheduled Date',
    dataIndex: 'scheduled_date',
    key: 'scheduled_date',
    render: (date: string) => formatDate(date),
  },
  {
    title: 'Completed Date',
    dataIndex: 'completed_date',
    key: 'completed_date',
    render: (date: string) => formatDate(date),
  },
  {
    title: 'Estimated Cost',
    dataIndex: 'estimated_cost',
    key: 'estimated_cost',
    render: (cost: string) =>
      `${parseFloat(cost).toFixed(2)} ${LOCAL_CURRENCY}`,
  },
  {
    title: 'Actual Cost',
    dataIndex: 'actual_cost',
    key: 'actual_cost',
    render: (cost: string | null) =>
      cost ? `${parseFloat(cost).toFixed(2)}  ${LOCAL_CURRENCY}` : '-',
  },
  {
    title: 'Status',
    dataIndex: 'status',
    key: 'status',
    render: (status: Procedure['status']) => (
      <Tag color={procedureStatusMap[status]?.color}>
        {procedureStatusMap[status]?.label || status}
      </Tag>
    ),
  },
  {
    title: 'Actions',
    key: 'actions',
    render: (record: Procedure) => <TableActions procedure={record} />,
  },
];

// --- Component ---
export default function Procedures({
  treatmentPlanId,
}: Readonly<{
  treatmentPlanId: string;
}>) {
  console.log(treatmentPlanId);

  const { data, isSuccess, isPending } = useAsync.auto({
    source: treatmentProceduresSource,
    autoRunArgs: [{ planId: treatmentPlanId }],
    condition: !!treatmentPlanId,
  });
  const modal = useModal();

  if (isPending) {
    return (
      <div className="flex h-[80vh] w-full items-center justify-center">
        <LoadingPage />
      </div>
    );
  }

  return (
    isSuccess && (
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-3xl font-bold tracking-tight text-transparent">
              Procedures
            </h1>
          </div>
          <div className="flex gap-2">
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() =>
                modal.open(AddProcedureModal.key, {
                  treatmentPlanId,
                })
              }
            >
              New Procedure
            </Button>
          </div>
        </div>

        {/* Table */}
        <Table<Procedure>
          rowKey="id"
          columns={procedureColumns}
          dataSource={data}
          pagination={false}
        />
      </div>
    )
  );
}
