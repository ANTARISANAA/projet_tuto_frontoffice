import { Typography } from 'antd';

const { Title } = Typography;

export default function BillingPage() {
  return (
    <div className="space-y-6">
      <Title level={1}>Gestion de la Facturation</Title>
      <p className="text-gray-600">
        Cette page permettra de gérer la comptabilité, créer des factures et
        suivre les paiements.
      </p>
      <div className="rounded-lg bg-purple-50 p-4">
        <p className="text-purple-800">
          Fonctionnalités à venir : création de factures, suivi des paiements,
          rapports financiers, etc.
        </p>
      </div>
    </div>
  );
}
