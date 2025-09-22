export default function Home() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">🏠 Inicio</h1>
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Bienvenido al Sistema Logístico</h2>
        <p className="text-gray-600 mb-4">
          Este es el panel principal donde puedes gestionar todos los aspectos de tu sistema logístico.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-800">Productos</h3>
            <p className="text-blue-600 text-sm">Gestiona tu inventario</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="font-semibold text-green-800">Categorías</h3>
            <p className="text-green-600 text-sm">Organiza tus productos</p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <h3 className="font-semibold text-purple-800">Movimientos</h3>
            <p className="text-purple-600 text-sm">Rastrea el inventario</p>
          </div>
        </div>
      </div>
    </div>
  );
}
