import React, { useState } from 'react';
import { ChevronRight, FileText, Users, Clock, AlertCircle, CheckCircle, MapPin } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function ReglamentoJudicial() {
  const [activeTab, setActiveTab] = useState('inicio');
  const [selectedLocalidad, setSelectedLocalidad] = useState('aplao');

  const localidades = {
    aplao: { nombre: 'Aplao', servidores: 12, icon: '🏛️' },
    chuquibamba: { nombre: 'Chuquibamba', servidores: 8, icon: '⚖️' },
    majes: { nombre: 'Majes', servidores: 10, icon: '📋' },
    lajoya: { nombre: 'La Joya', servidores: 15, icon: '🔔' },
    mollendo: { nombre: 'Mollendo', servidores: 18, icon: '📞' }
  };

  // Datos para gráficos
  const jornadalaboralData = [
    { tipo: 'Jornada Regular', horas: 8 },
    { tipo: 'Refrigerio', horas: 1 },
    { tipo: 'Descanso Semanal', horas: 16 }
  ];

  const tiposLicenciasData = [
    { name: 'Licencias con Goce', value: 12 },
    { name: 'Licencias sin Goce', value: 5 },
    { name: 'Permisos', value: 8 }
  ];

  const procesoDisciplinarioData = [
    { etapa: 'Investigación', duracion: 30 },
    { etapa: 'Audiencia', duracion: 5 },
    { etapa: 'Resolución', duracion: 10 }
  ];

  const derechosObligacionesData = [
    { categoria: 'Derechos', cantidad: 20 },
    { categoria: 'Obligaciones', cantidad: 27 },
    { categoria: 'Prohibiciones', cantidad: 23 }
  ];

  const COLORS = ['#1a3a52', '#d4a574', '#2d5a7b', '#c41e3a'];

  const secciones = {
    inicio: (
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white p-8 rounded-lg shadow-lg">
          <h1 style={{ fontFamily: 'Georgia' }} className="text-4xl font-bold mb-4">
            Reglamento Interno de Trabajo
          </h1>
          <p className="text-lg text-blue-100 mb-6">
            Poder Judicial del Perú - Guía Completa para Servidores Judiciales
          </p>
          <p className="text-blue-50">
            Esta plataforma te ayuda a comprender tus derechos, obligaciones y los procedimientos que rigen tu relación laboral con el Poder Judicial.
          </p>
        </div>

        {/* Localidades Destacadas */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {Object.entries(localidades).map(([key, loc]) => (
            <button
              key={key}
              onClick={() => setSelectedLocalidad(key)}
              className={`p-4 rounded-lg text-center transition-all ${
                selectedLocalidad === key
                  ? 'bg-yellow-600 text-white shadow-lg transform scale-105'
                  : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              <div className="text-2xl mb-2">{loc.icon}</div>
              <p className="font-bold text-sm">{loc.nombre}</p>
              <p className="text-xs mt-1">{loc.servidores} servidores</p>
            </button>
          ))}
        </div>

        {/* Tarjeta de Localidad Seleccionada */}
        <div className="bg-gradient-to-br from-blue-50 to-white border-2 border-yellow-600 p-6 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-blue-900">{localidades[selectedLocalidad].nombre}</h2>
              <p className="text-gray-600 flex items-center mt-2">
                <MapPin className="w-4 h-4 mr-2" />
                Servidores judiciales registrados: {localidades[selectedLocalidad].servidores}
              </p>
            </div>
            <div className="text-5xl">{localidades[selectedLocalidad].icon}</div>
          </div>
          <p className="text-gray-700">
            Bienvenido al portal de información. Usa el menú lateral para acceder a las diferentes secciones del reglamento.
          </p>
        </div>

        {/* Estadísticas Generales */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-900">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Jornada Laboral</p>
                <p className="text-3xl font-bold text-blue-900">8 horas</p>
              </div>
              <Clock className="w-8 h-8 text-blue-900" />
            </div>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Vacaciones Anuales</p>
                <p className="text-3xl font-bold text-yellow-600">30 días</p>
              </div>
              <CheckCircle className="w-8 h-8 text-yellow-600" />
            </div>
          </div>
          <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Tipos de Licencia</p>
                <p className="text-3xl font-bold text-red-600">17</p>
              </div>
              <FileText className="w-8 h-8 text-red-600" />
            </div>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-gray-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Sanciones Posibles</p>
                <p className="text-3xl font-bold text-gray-800">4</p>
              </div>
              <AlertCircle className="w-8 h-8 text-gray-800" />
            </div>
          </div>
        </div>
      </div>
    ),

    jornada: (
      <div className="space-y-8">
        <div className="bg-blue-900 text-white p-6 rounded-lg">
          <h2 style={{ fontFamily: 'Georgia' }} className="text-3xl font-bold mb-2">Jornada y Horario de Trabajo</h2>
          <p>Capítulo II: Regulación de tiempos y horarios laborales</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow border-t-4 border-blue-900">
            <h3 className="text-xl font-bold mb-4 text-blue-900">Jornada Laboral Regular</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <ChevronRight className="w-5 h-5 text-yellow-600 mr-2 mt-0.5 flex-shrink-0" />
                <span><strong>Personal Administrativo y Jurisdiccional:</strong> 8 horas diarias / 40 horas semanales</span>
              </li>
              <li className="flex items-start">
                <ChevronRight className="w-5 h-5 text-yellow-600 mr-2 mt-0.5 flex-shrink-0" />
                <span><strong>Personal de Seguridad:</strong> 48 horas semanales</span>
              </li>
              <li className="flex items-start">
                <ChevronRight className="w-5 h-5 text-yellow-600 mr-2 mt-0.5 flex-shrink-0" />
                <span><strong>Refrigerio:</strong> 60 minutos (no cuenta como jornada)</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-4 text-blue-900">Distribución de la Jornada</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={jornadalaboralData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ tipo, horas }) => `${tipo}: ${horas}h`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="horas"
                >
                  {COLORS.map((color, index) => (
                    <Cell key={`cell-${index}`} fill={color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-yellow-50 border-l-4 border-yellow-600 p-6 rounded">
          <h3 className="text-lg font-bold text-yellow-900 mb-3">⏰ Tardanza y Tolerancia</h3>
          <ul className="space-y-2 text-gray-700">
            <li>✓ <strong>Tolerancia diaria:</strong> Máximo 15 minutos posteriores a la hora de ingreso</li>
            <li>✓ <strong>Límite mensual:</strong> No exceder 90 minutos acumulados</li>
            <li>✓ <strong>Compensación:</strong> Debe ser compensada el mismo día por el servidor</li>
            <li>⚠️ <strong>Descuento:</strong> Se aplica descuento proporcional al tiempo no laborado</li>
          </ul>
        </div>

        <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded">
          <h3 className="text-lg font-bold text-red-900 mb-3">🚫 Inasistencia</h3>
          <p className="text-gray-700 mb-3">Se considera inasistencia:</p>
          <ul className="space-y-2 text-gray-700">
            <li>• No concurrencia al centro de trabajo sin justificación</li>
            <li>• Retiro antes de la hora de salida sin autorización</li>
            <li>• Ingreso pasado la tolerancia sin autorización correspondiente</li>
            <li>• Omisión injustificada del registro de ingreso o salida</li>
          </ul>
        </div>
      </div>
    ),

    derechos: (
      <div className="space-y-8">
        <div className="bg-green-900 text-white p-6 rounded-lg">
          <h2 style={{ fontFamily: 'Georgia' }} className="text-3xl font-bold mb-2">Tus Derechos como Servidor Judicial</h2>
          <p>Capítulo VI: Lo que te corresponde por ley</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-600">
              <h3 className="font-bold text-green-900 mb-2">💰 Remuneración y Beneficios</h3>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>✓ Recibir pago de remuneraciones dentro de límites presupuestales</li>
                <li>✓ Beneficios sociales según régimen laboral</li>
                <li>✓ Seguro de vida en caso de accidente laboral</li>
              </ul>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
              <h3 className="font-bold text-blue-900 mb-2">🏖️ Descanso y Vacaciones</h3>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>✓ 30 días de vacaciones anuales</li>
                <li>✓ Descanso semanal de 2 días (preferente sábado-domingo)</li>
                <li>✓ Refrigerio de 60 minutos diarios</li>
              </ul>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-600">
              <h3 className="font-bold text-purple-900 mb-2">👨‍👩‍👧 Protección Familiar</h3>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>✓ Licencia por maternidad (49 + 49 días)</li>
                <li>✓ Licencia por paternidad (10-30 días)</li>
                <li>✓ Permiso por lactancia materna</li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-4 text-gray-800">Comparativa de Derechos, Obligaciones y Prohibiciones</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={derechosObligacionesData} layout="vertical" margin={{ top: 5, right: 30, left: 120, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="categoria" type="category" width={110} />
                <Tooltip />
                <Bar dataKey="cantidad" fill="#1a3a52" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-white p-6 rounded-lg border-2 border-green-600">
          <h3 className="text-lg font-bold text-green-900 mb-4">🎓 Derechos Adicionales</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start">
              <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold text-gray-900">Capacitación y Desarrollo</p>
                <p className="text-sm text-gray-600">Acceso a programas de capacitación y especialización</p>
              </div>
            </div>
            <div className="flex items-start">
              <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold text-gray-900">Sindicalización</p>
                <p className="text-sm text-gray-600">Derecho a la libre sindicalización y representación</p>
              </div>
            </div>
            <div className="flex items-start">
              <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold text-gray-900">Trato Digno</p>
                <p className="text-sm text-gray-600">Ser tratado con cortesía y respeto por superiores</p>
              </div>
            </div>
            <div className="flex items-start">
              <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold text-gray-900">Seguridad Social</p>
                <p className="text-sm text-gray-600">Cobertura de seguridad social en salud y pensiones</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),

    obligaciones: (
      <div className="space-y-8">
        <div className="bg-orange-900 text-white p-6 rounded-lg">
          <h2 style={{ fontFamily: 'Georgia' }} className="text-3xl font-bold mb-2">Tus Obligaciones</h2>
          <p>Capítulo VI: Lo que debes cumplir como servidor judicial</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-600">
              <h3 className="font-bold text-orange-900 mb-2">📋 Comportamiento y Conducta</h3>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>✓ Guardar comportamiento adecuado basado en valores éticos</li>
                <li>✓ Ser honesto e íntegro en el desempeño de funciones</li>
                <li>✓ Mostrar dedicación, eficiencia y productividad</li>
                <li>✓ Mantener respeto y cordialidad con superiores y compañeros</li>
              </ul>
            </div>

            <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-600">
              <h3 className="font-bold text-red-900 mb-2">🔒 Confidencialidad y Seguridad</h3>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>✓ Guardar reserva sobre actividades y documentos del PJ</li>
                <li>✓ Proteger y conservar bienes e información institucional</li>
                <li>✓ Cumplir normas de seguridad informática</li>
              </ul>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
              <h3 className="font-bold text-blue-900 mb-2">👔 Presentación y Uniforme</h3>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>✓ Concurrir con uniforme institucional autorizado</li>
                <li>✓ Mantener higiene y presentación profesional</li>
                <li>✓ Conducirse con corrección dentro y fuera del centro</li>
              </ul>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-600">
              <h3 className="font-bold text-yellow-900 mb-2">⚖️ Cumplimiento de Normas</h3>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>✓ Observar plazos legales establecidos</li>
                <li>✓ Cumplir con órdenes de superiores jerárquicos</li>
                <li>✓ Respetar niveles jerárquicos durante funciones</li>
              </ul>
            </div>

            <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-600">
              <h3 className="font-bold text-green-900 mb-2">🎯 Rendimiento y Productividad</h3>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>✓ Desempeñar funciones con idoneidad y oportunidad</li>
                <li>✓ Garantizar calidad en información brindada</li>
                <li>✓ Participar activamente en capacitaciones</li>
              </ul>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-600">
              <h3 className="font-bold text-purple-900 mb-2">🏥 Salud y Bienestar</h3>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>✓ Velar por el cuidado de su salud física y mental</li>
                <li>✓ Someterse a exámenes preventivos anuales</li>
                <li>✓ Reportar situaciones de riesgo a superior inmediato</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-red-100 border-l-4 border-red-600 p-6 rounded">
          <h3 className="text-lg font-bold text-red-900 mb-4">⚠️ Obligaciones Críticas - Incumplimiento = Sanción</h3>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start">
              <AlertCircle className="w-5 h-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
              <span><strong>Reportar actos indebidos:</strong> Informar a superior sobre posibles actos de corrupción o soborno</span>
            </li>
            <li className="flex items-start">
              <AlertCircle className="w-5 h-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
              <span><strong>Imparcialidad:</strong> Actuar con neutralidad en desempeño de funciones</span>
            </li>
            <li className="flex items-start">
              <AlertCircle className="w-5 h-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
              <span><strong>Entrega de cargo:</strong> Devolver documento de identificación y bienes asignados al terminar relación laboral</span>
            </li>
          </ul>
        </div>
      </div>
    ),

    licencias: (
      <div className="space-y-8">
        <div className="bg-indigo-900 text-white p-6 rounded-lg">
          <h2 style={{ fontFamily: 'Georgia' }} className="text-3xl font-bold mb-2">Licencias y Permisos</h2>
          <p>Capítulo II: Tipos de ausencias autorizadas</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-bold mb-4 text-gray-800">Cuántos tipos de licencias existen</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={tiposLicenciasData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {COLORS.map((color, index) => (
                  <Cell key={`cell-${index}`} fill={color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-green-50 to-white p-6 rounded-lg shadow border-2 border-green-600">
            <h3 className="text-lg font-bold text-green-900 mb-4">✅ Licencias CON Goce de Haber</h3>
            <ul className="space-y-3 text-sm text-gray-700">
              <li><strong>Gravidez:</strong> 49 días pre-natal + 49 días post-natal</li>
              <li><strong>Adopción:</strong> 30 días naturales</li>
              <li><strong>Paternidad:</strong> 10-30 días según circunstancias</li>
              <li><strong>Enfermedad:</strong> Según certificado médico (primeros 20 días por PJ)</li>
              <li><strong>Lactancia materna:</strong> 1 hora diaria hasta que hijo cumpla 1 año</li>
              <li><strong>Matrimonio:</strong> Hasta 5 días consecutivos</li>
              <li><strong>Fallecimiento familiar:</strong> 15 días calendario</li>
              <li><strong>Capacitación oficial:</strong> Según duración del programa</li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-yellow-50 to-white p-6 rounded-lg shadow border-2 border-yellow-600">
            <h3 className="text-lg font-bold text-yellow-900 mb-4">❌ Licencias SIN Goce de Haber</h3>
            <ul className="space-y-3 text-sm text-gray-700">
              <li><strong>Personal:</strong> Hasta 12 meses máximo (si se trabajó 6 meses previos)</li>
              <li><strong>Capacitación no oficial:</strong> Hasta 2 años (alineada a funciones)</li>
              <li><strong>Salud familiar:</strong> Hasta 6 meses excepcional (según informe médico)</li>
              <li><strong>Cargos de confianza:</strong> Mientras dure la designación</li>
              <li><strong>Estudios/Pasantías:</strong> Hasta 2 licencias anuales de 5 días hábiles</li>
              <li><strong>Violencia familiar:</strong> 5 días laborables en 30 días o 15 en 180 días</li>
            </ul>
          </div>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded">
          <h3 className="text-lg font-bold text-blue-900 mb-4">📅 Permisos (Ausencia parcial o por horas)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="font-semibold text-gray-900 mb-2">Por Enfermedad</p>
              <p className="text-sm text-gray-700">Requiere certificado médico o certificado de incapacidad temporal</p>
            </div>
            <div>
              <p className="font-semibold text-gray-900 mb-2">Cita Médica</p>
              <p className="text-sm text-gray-700">Solicitar con anticipación, presentar comprobante de atención</p>
            </div>
            <div>
              <p className="font-semibold text-gray-900 mb-2">Comisión de Servicios</p>
              <p className="text-sm text-gray-700">Desplazamiento temporal fuera de sede para funciones oficiales</p>
            </div>
            <div>
              <p className="font-semibold text-gray-900 mb-2">Citación Judicial</p>
              <p className="text-sm text-gray-700">Citación judicial, militar, policial o administrativa (con comprobante)</p>
            </div>
          </div>
        </div>

        <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded">
          <h3 className="text-lg font-bold text-red-900 mb-4">⚠️ Requisitos Importantes</h3>
          <ul className="space-y-2 text-gray-700 text-sm">
            <li>✓ Solicitudes deben presentarse con anticipación (según tipo de licencia)</li>
            <li>✓ Requieren aprobación del jefe/a inmediato/a</li>
            <li>✓ Debe demostrarse documentación que acredite el motivo</li>
            <li>✓ La solicitud se niega si no hay conformidad de la institución</li>
            <li>✓ Durante una licencia no procede otorgar vacaciones</li>
          </ul>
        </div>
      </div>
    ),

    disciplina: (
      <div className="space-y-8">
        <div className="bg-red-900 text-white p-6 rounded-lg">
          <h2 style={{ fontFamily: 'Georgia' }} className="text-3xl font-bold mb-2">Procedimiento Disciplinario</h2>
          <p>Capítulo XIV: Cómo funciona el proceso sancionador</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-bold mb-4 text-gray-800">Timeline del Proceso Disciplinario</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={procesoDisciplinarioData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="etapa" />
              <YAxis label={{ value: 'Días promedio', angle: -90, position: 'insideLeft' }} />
              <Tooltip label="Duración estimada" />
              <Bar dataKey="duracion" fill="#c41e3a" name="Duración (días)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-red-50 p-6 rounded-lg shadow border-2 border-red-600">
            <h3 className="text-lg font-bold text-red-900 mb-4">🔴 Sanciones Posibles (por gravedad)</h3>
            <ol className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="font-bold text-red-600 mr-3">1.</span>
                <div>
                  <p className="font-semibold">Amonestación Verbal</p>
                  <p className="text-sm text-gray-600">Falta leve - Sólo comunicación verbal</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="font-bold text-red-600 mr-3">2.</span>
                <div>
                  <p className="font-semibold">Amonestación Escrita</p>
                  <p className="text-sm text-gray-600">Falta leve - Documento formal registrado</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="font-bold text-red-600 mr-3">3.</span>
                <div>
                  <p className="font-semibold">Suspensión sin Goce</p>
                  <p className="text-sm text-gray-600">Falta grave - Ausencia del trabajo sin pago</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="font-bold text-red-600 mr-3">4.</span>
                <div>
                  <p className="font-semibold">Destitución</p>
                  <p className="text-sm text-gray-600">Falta muy grave - Cese de la relación laboral</p>
                </div>
              </li>
            </ol>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg shadow border-2 border-blue-600">
            <h3 className="text-lg font-bold text-blue-900 mb-4">📋 Faltas Administrativas Leves</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ Inasistencia 3 días consecutivos O 5 no consecutivos en mes</li>
              <li>✓ Tardanzas mayores a 90 min acumulados/mes</li>
              <li>✓ Omisión injustificada de registro de asistencia</li>
              <li>✓ Incumplimiento de normas de higiene y seguridad leve</li>
              <li>✓ Uso de tiempo laboral en asuntos personales sin urgencia</li>
              <li>✓ Prestar servicios profesionales durante horas de trabajo</li>
              <li>✓ Ingresar pasada hora de tolerancia sin autorización</li>
              <li>✓ Registrar asistencia de otro servidor</li>
              <li>✓ Crear condiciones insalubres en el centro</li>
              <li>✓ Fomentar tertulias injustificadas</li>
            </ul>
          </div>
        </div>

        <div className="bg-yellow-50 border-l-4 border-yellow-600 p-6 rounded">
          <h3 className="text-lg font-bold text-yellow-900 mb-4">⚙️ Etapas del Procedimiento Disciplinario</h3>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-yellow-600 text-white font-bold text-sm flex-shrink-0">1</div>
              <div className="ml-4">
                <p className="font-semibold text-gray-900">Investigación (Instructor)</p>
                <p className="text-sm text-gray-600">Se recopilan pruebas y testimonios. Duración: 30 días aproximadamente</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-yellow-600 text-white font-bold text-sm flex-shrink-0">2</div>
              <div className="ml-4">
                <p className="font-semibold text-gray-900">Defensa del Servidor</p>
                <p className="text-sm text-gray-600">El servidor puede presentar descargos y pruebas en su favor</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-yellow-600 text-white font-bold text-sm flex-shrink-0">3</div>
              <div className="ml-4">
                <p className="font-semibold text-gray-900">Resolución (Sancionador)</p>
                <p className="text-sm text-gray-600">Autoridad competente emite resolución con sanción o absolución. Duración: 10 días</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-yellow-600 text-white font-bold text-sm flex-shrink-0">4</div>
              <div className="ml-4">
                <p className="font-semibold text-gray-900">Notificación</p>
                <p className="text-sm text-gray-600">Se comunica formalmente al servidor y se registra en su legajo</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-red-100 border-l-4 border-red-600 p-6 rounded">
          <h3 className="text-lg font-bold text-red-900 mb-3">✋ Derechos Fundamentales en el Proceso</h3>
          <ul className="space-y-2 text-gray-700">
            <li>✓ <strong>Debido proceso:</strong> Investigación inmediata, reservada e imparcial</li>
            <li>✓ <strong>Derecho a defensa:</strong> Poder presentar pruebas y testimonios</li>
            <li>✓ <strong>Confidencialidad:</strong> El proceso es reservado y confidencial</li>
            <li>✓ <strong>Protección de víctimas:</strong> Protección de testigos en caso necesario</li>
          </ul>
        </div>
      </div>
    ),

    seguridad: (
      <div className="space-y-8">
        <div className="bg-teal-900 text-white p-6 rounded-lg">
          <h2 style={{ fontFamily: 'Georgia' }} className="text-3xl font-bold mb-2">Seguridad y Salud en el Trabajo</h2>
          <p>Capítulo XII: Protección de tu bienestar</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-teal-50 p-6 rounded-lg shadow border-2 border-teal-600">
            <h3 className="text-lg font-bold text-teal-900 mb-4">🏥 Obligaciones del Poder Judicial</h3>
            <ul className="space-y-3 text-sm text-gray-700">
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-teal-600 mr-2 mt-0.5 flex-shrink-0" />
                <span>Establecer medidas de prevención y protección</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-teal-600 mr-2 mt-0.5 flex-shrink-0" />
                <span>Garantizar ambiente de trabajo seguro</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-teal-600 mr-2 mt-0.5 flex-shrink-0" />
                <span>Evaluar riesgos ocupacionales regularmente</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-teal-600 mr-2 mt-0.5 flex-shrink-0" />
                <span>Proporcionar equipo de protección necesario</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-teal-600 mr-2 mt-0.5 flex-shrink-0" />
                <span>Brindar capacitación en seguridad y salud</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-teal-600 mr-2 mt-0.5 flex-shrink-0" />
                <span>Realizar exámenes médicos ocupacionales</span>
              </li>
            </ul>
          </div>

          <div className="bg-orange-50 p-6 rounded-lg shadow border-2 border-orange-600">
            <h3 className="text-lg font-bold text-orange-900 mb-4">👤 Tus Obligaciones en Seguridad</h3>
            <ul className="space-y-3 text-sm text-gray-700">
              <li className="flex items-start">
                <AlertCircle className="w-4 h-4 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                <span>Cumplir medidas de seguridad establecidas</span>
              </li>
              <li className="flex items-start">
                <AlertCircle className="w-4 h-4 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                <span>Participar en capacitaciones sobre seguridad</span>
              </li>
              <li className="flex items-start">
                <AlertCircle className="w-4 h-4 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                <span>Reportar inmediatamente anomalías de seguridad</span>
              </li>
              <li className="flex items-start">
                <AlertCircle className="w-4 h-4 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                <span>Participar en simulacros de evacuación</span>
              </li>
              <li className="flex items-start">
                <AlertCircle className="w-4 h-4 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                <span>Cuidar equipos e instalaciones de seguridad</span>
              </li>
              <li className="flex items-start">
                <AlertCircle className="w-4 h-4 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                <span>Comunicar situaciones de riesgo a superior</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded">
          <h3 className="text-lg font-bold text-red-900 mb-4">🚨 Accidentes de Trabajo</h3>
          <p className="text-gray-700 mb-4">Si sufres un accidente laboral o enfermedad ocupacional:</p>
          <ol className="space-y-3 text-gray-700">
            <li className="flex items-start">
              <span className="font-bold text-red-600 mr-3">1.</span>
              <span>Comunica inmediatamente a tu superior y a la Gerencia de Recursos Humanos</span>
            </li>
            <li className="flex items-start">
              <span className="font-bold text-red-600 mr-3">2.</span>
              <span>Recibe atención en el tópico de la Entidad o centro médico autorizado</span>
            </li>
            <li className="flex items-start">
              <span className="font-bold text-red-600 mr-3">3.</span>
              <span>El PJ debe registrar el accidente en el sistema de salud</span>
            </li>
            <li className="flex items-start">
              <span className="font-bold text-red-600 mr-3">4.</span>
              <span>Recibirás licencia pagada según sea necesario para recuperación</span>
            </li>
          </ol>
        </div>

        <div className="bg-green-50 border-l-4 border-green-600 p-6 rounded">
          <h3 className="text-lg font-bold text-green-900 mb-4">🌿 Hostigamiento Sexual - Política de Cero Tolerancia</h3>
          <p className="text-gray-700 mb-4">El Poder Judicial tiene una política de cero tolerancia contra el hostigamiento sexual.</p>
          <div className="space-y-3 text-sm text-gray-700">
            <p><strong>Si experimentas hostigamiento sexual:</strong></p>
            <ul className="list-disc list-inside space-y-2">
              <li>Puedes denunciar ante la Gerencia de Recursos Humanos</li>
              <li>La investigación es confidencial e imparcial</li>
              <li>Recibirás protección de represalias</li>
              <li>El proceso será rápido y eficaz</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  };

  const menuItems = [
    { id: 'inicio', label: '🏠 Inicio', icon: '🏠' },
    { id: 'jornada', label: '⏰ Jornada Laboral', icon: '⏰' },
    { id: 'derechos', label: '✅ Tus Derechos', icon: '✅' },
    { id: 'obligaciones', label: '📋 Tus Obligaciones', icon: '📋' },
    { id: 'licencias', label: '📅 Licencias y Permisos', icon: '📅' },
    { id: 'disciplina', label: '⚖️ Disciplina', icon: '⚖️' },
    { id: 'seguridad', label: '🏥 Seguridad y Salud', icon: '🏥' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-900 to-blue-800 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-500 text-blue-900 p-2 rounded-lg">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h1 style={{ fontFamily: 'Georgia' }} className="text-2xl font-bold">Poder Judicial</h1>
              <p className="text-blue-100 text-xs">Reglamento Interno de Trabajo</p>
            </div>
          </div>
          <div className="text-sm text-blue-100">
            📍 Región Arequipa
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <aside className="lg:col-span-1">
          <nav className="bg-white rounded-lg shadow-md overflow-hidden sticky top-24">
            <div className="bg-blue-900 text-white p-4">
              <h2 className="font-bold text-sm">📚 Menú de Temas</h2>
            </div>
            <div className="divide-y">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full text-left px-4 py-3 transition-colors text-sm font-medium ${
                    activeTab === item.id
                      ? 'bg-yellow-100 text-blue-900 border-r-4 border-yellow-600'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <span className="mr-2">{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </div>
          </nav>

          {/* Localidades en sidebar */}
          <div className="bg-white rounded-lg shadow-md mt-6 overflow-hidden">
            <div className="bg-yellow-600 text-white p-4">
              <h2 className="font-bold text-sm">📍 Tu Localidad</h2>
            </div>
            <div className="p-4 space-y-2">
              {Object.entries(localidades).map(([key, loc]) => (
                <button
                  key={key}
                  onClick={() => setSelectedLocalidad(key)}
                  className={`w-full text-left px-3 py-2 rounded text-xs transition-colors ${
                    selectedLocalidad === key
                      ? 'bg-yellow-100 text-yellow-900 font-bold border-l-4 border-yellow-600'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {loc.icon} {loc.nombre}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="lg:col-span-3">
          {secciones[activeTab]}
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-blue-900 text-white mt-12">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold mb-2">📍 Localidades Atendidas</h3>
              <ul className="text-blue-100 text-sm space-y-1">
                {Object.values(localidades).map((loc) => (
                  <li key={loc.nombre}>{loc.icon} {loc.nombre}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-2">📞 Contacto</h3>
              <p className="text-blue-100 text-sm">Gerencia de Recursos Humanos y Bienestar</p>
              <p className="text-blue-100 text-sm">Poder Judicial del Perú</p>
            </div>
            <div>
              <h3 className="font-bold mb-2">📄 Documento Base</h3>
              <p className="text-blue-100 text-sm">Reglamento Interno de Trabajo v.002</p>
              <p className="text-blue-100 text-sm">Fecha: 27/10/2023</p>
            </div>
          </div>
          <div className="border-t border-blue-800 mt-6 pt-6 text-center text-blue-100 text-xs">
            <p>Poder Judicial del Perú © 2024 | Portal Educativo de Cumplimiento Normativo</p>
            <p className="mt-2">Accesible para servidores judicales en zonas rurales y urbanas</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
