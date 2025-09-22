export default function Projects() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">📁 Proyectos</h1>
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Gestión de Proyectos</h2>
        <p className="text-gray-600 mb-6">
          Aquí puedes gestionar todos tus proyectos logísticos y sus detalles.
        </p>
        
        <div className="space-y-4">
          <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <h3 className="font-semibold text-lg">Proyecto 1: Optimización de Rutas</h3>
            <p className="text-gray-600 text-sm">Mejora de eficiencia en la distribución</p>
            <div className="mt-2">
              <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">Activo</span>
            </div>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <h3 className="font-semibold text-lg">Proyecto 2: Automatización de Inventario</h3>
            <p className="text-gray-600 text-sm">Sistema automático de control de stock</p>
            <div className="mt-2">
              <span className="inline-block bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">En Progreso</span>
            </div>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <h3 className="font-semibold text-lg">Proyecto 3: Integración de APIs</h3>
            <p className="text-gray-600 text-sm">Conectar con sistemas externos</p>
            <div className="mt-2">
              <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">Planificado</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
