export default function AdministrationPage() {
  return (
    <div className="space-y-6">
      <h1 className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-3xl font-bold tracking-tight text-transparent">
        Administration
      </h1>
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
