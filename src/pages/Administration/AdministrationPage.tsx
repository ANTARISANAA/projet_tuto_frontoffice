import { Typography } from 'antd';

const { Title } = Typography;

export default function AdministrationPage() {
  return (
    <div className="space-y-6">
      <Title level={1}>Administration</Title>
      <p className="text-gray-600">
        Cette page permettra de configurer les paramètres du système et gérer
        les utilisateurs.
      </p>
      <div className="rounded-lg bg-red-50 p-4">
        <p className="text-red-800">
          Fonctionnalités à venir : gestion des utilisateurs, paramètres
          système, sauvegardes, etc.
        </p>
      </div>
    </div>
  );
}
