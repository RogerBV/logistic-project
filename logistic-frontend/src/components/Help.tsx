export default function Help() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">❓ Ayuda</h1>
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Centro de Ayuda</h2>
        <p className="text-gray-600 mb-6">
          Encuentra respuestas a las preguntas más frecuentes y recursos útiles.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Preguntas Frecuentes</h3>
            <div className="space-y-3">
              <div className="border border-gray-200 rounded-lg p-3">
                <h4 className="font-medium">¿Cómo agregar un nuevo producto?</h4>
                <p className="text-sm text-gray-600">Ve a la sección de Productos y haz clic en "Agregar Nuevo"</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-3">
                <h4 className="font-medium">¿Cómo crear una categoría?</h4>
                <p className="text-sm text-gray-600">En la sección de Categorías, usa el botón "Nueva Categoría"</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-3">
                <h4 className="font-medium">¿Cómo exportar datos?</h4>
                <p className="text-sm text-gray-600">Ve a Configuración y selecciona "Exportar Datos"</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Recursos</h3>
            <div className="space-y-3">
              <a href="#" className="block border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors">
                <h4 className="font-medium">📖 Manual de Usuario</h4>
                <p className="text-sm text-gray-600">Guía completa del sistema</p>
              </a>
              <a href="#" className="block border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors">
                <h4 className="font-medium">🎥 Videos Tutoriales</h4>
                <p className="text-sm text-gray-600">Aprende paso a paso</p>
              </a>
              <a href="#" className="block border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors">
                <h4 className="font-medium">💬 Soporte Técnico</h4>
                <p className="text-sm text-gray-600">Contacta con nuestro equipo</p>
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <h4 className="font-semibold text-blue-800 mb-2">¿Necesitas ayuda adicional?</h4>
          <p className="text-blue-700 text-sm mb-3">
            Nuestro equipo de soporte está disponible 24/7 para ayudarte.
          </p>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
            Contactar Soporte
          </button>
        </div>
      </div>
    </div>
  );
}
