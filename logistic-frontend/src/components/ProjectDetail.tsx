interface ProjectDetailProps {
  title: string;
}

export default function ProjectDetail({ title }: ProjectDetailProps) {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">📁 {title}</h1>
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Detalles del Proyecto</h2>
        <p className="text-gray-600 mb-6">
          Aquí puedes ver y gestionar todos los detalles específicos de este proyecto.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Información General</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
                <span className="inline-block bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full">Activo</span>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Fecha de inicio</label>
                <p className="text-gray-600">15 de Enero, 2024</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Progreso</label>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{width: '75%'}}></div>
                </div>
                <p className="text-sm text-gray-600 mt-1">75% completado</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Tareas</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <input type="checkbox" className="rounded" defaultChecked />
                <span className="text-sm">Análisis de requisitos</span>
              </div>
              <div className="flex items-center space-x-2">
                <input type="checkbox" className="rounded" defaultChecked />
                <span className="text-sm">Diseño de arquitectura</span>
              </div>
              <div className="flex items-center space-x-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">Implementación</span>
              </div>
              <div className="flex items-center space-x-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">Pruebas</span>
              </div>
              <div className="flex items-center space-x-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">Despliegue</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-gray-200">
          <h3 className="font-semibold text-lg mb-3">Comentarios</h3>
          <div className="space-y-3">
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-sm text-gray-700">El proyecto avanza según lo planificado. Se espera completar la implementación en las próximas 2 semanas.</p>
              <p className="text-xs text-gray-500 mt-1">- Juan Pérez, 2 días atrás</p>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-sm text-gray-700">Excelente trabajo en el diseño de la arquitectura. Todo está muy bien documentado.</p>
              <p className="text-xs text-gray-500 mt-1">- María García, 1 semana atrás</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
