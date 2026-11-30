import clientLogger from "../../utils/clientLogger";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { submitRegistrationRequest } from "../../api/auth";
import {
  User,
  Mail,
  Building,
  Phone,
  Briefcase,
  FileText,
  ShieldCheck,
  ArrowRight,
  CheckCircle,
  Loader2,
  AlertCircle,
  Info
} from "lucide-react";
import Logo from "../../assets/fondosYlogos/Logo.png";
import LogoBlanco from "../../assets/fondosYlogos/Logo_blanco.png";

// --- PALETA DE COLORES VISIÓN CIRCULAR ---
const BRAND = {
  blue: "#2C67B0",       // Azul Principal
  darkBlue: "#005380",   // Azul Logo/Profundo (Fondo lateral)
  lightBlue: "#7FB8D9",  // Azul Claro
  green: "#B1D357",      // Verde Principal (Botón de acción)
  darkGreen: "#8CB200",  // Verde Hover
  gray: "#6B7280",
};

export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    position: "",
    message: "",
    website: "", // Honeypot field (hidden from humans)
  });

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isCooldown, setIsCooldown] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const validate = () => {
    const trimmedName = formData.name.trim();
    if (!trimmedName || trimmedName.length < 3) {
      setError("El nombre completo debe tener al menos 3 caracteres.");
      return false;
    }

    const trimmedEmail = formData.email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail || !emailRegex.test(trimmedEmail)) {
      setError("Por favor ingresa un correo electrónico válido.");
      return false;
    }

    if (formData.phone && formData.phone.length > 50) {
      setError("El teléfono no puede superar los 50 caracteres.");
      return false;
    }

    if (formData.company && formData.company.length > 150) {
      setError("El nombre de la organización no puede superar los 150 caracteres.");
      return false;
    }

    if (formData.message && formData.message.length > 1000) {
      setError("El motivo o mensaje no puede superar los 1000 caracteres.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (isCooldown) {
      setError("Por favor espera unos instantes antes de enviar otra solicitud.");
      return;
    }

    if (!validate()) return;

    setIsLoading(true);
    try {
      await submitRegistrationRequest({
        name: formData.name.trim(),
        email: formData.email.trim(),
        company: formData.company.trim(),
        phone: formData.phone.trim(),
        position: formData.position.trim(),
        message: formData.message.trim(),
        website: formData.website, // Honeypot
      });

      setShowSuccessModal(true);
      setIsCooldown(true);
      setTimeout(() => setIsCooldown(false), 30000); // 30s client cooldown
    } catch (err) {
      clientLogger.error("Error al enviar solicitud de registro:", err);
      const msg =
        err.response?.data?.message ||
        "No se pudo enviar la solicitud en este momento. Inténtalo más tarde o contacta al administrador.";
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-white font-sans overflow-hidden">
      {/* SECCIÓN IZQUIERDA - BRANDING */}
      <div
        className="hidden lg:flex w-[45%] relative mt-16 flex-col justify-between p-10 text-white"
        style={{
          background: `linear-gradient(135deg, ${BRAND.darkBlue} 0%, ${BRAND.blue} 100%)`,
        }}
      >
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>

        <div className="relative z-10 mt-6">
          <img src={LogoBlanco} className="h-12 w-auto mb-8" alt="Visión Circular Logo" />
          <h1 className="text-4xl font-bold leading-tight mb-4">
            Economía Circular <br />
            <span style={{ color: BRAND.green }}>en acción</span>
          </h1>
          <p className="text-blue-100 text-sm max-w-sm leading-relaxed mb-6">
            Plataforma integral para la articulación, seguimiento normativo y gestión de iniciativas de economía circular.
          </p>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 max-w-sm">
            <div className="flex items-start gap-3">
              <ShieldCheck size={28} className="text-[#B1D357] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-sm text-white">Acceso Institucional Seguro</h4>
                <p className="text-xs text-blue-100 mt-1 leading-relaxed">
                  Para proteger la privacidad de los proyectos y documentos, las cuentas son verificadas y aprovisionadas directamente por el administrador.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs text-blue-200">
          © {new Date().getFullYear()} Visión Circular. Todos los derechos reservados.
        </div>
      </div>

      {/* SECCIÓN DERECHA - FORMULARIO */}
      <div className="w-full lg:w-[55%] flex mt-20 lg:mt-16 items-center justify-center p-4 sm:p-8 bg-gray-50/50 min-h-screen">
        <div className="w-full max-w-xl bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-100">
          {/* Logo Móvil */}
          <div className="lg:hidden flex justify-center mb-4">
            <img src={Logo} className="h-9 w-auto" alt="Logo" />
          </div>

          <div className="mb-6 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
              Solicitud de Acceso
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Ingresa tus datos institucionales para solicitar tu cuenta
            </p>
          </div>

          {/* Aviso de Gobernanza / Seguridad */}
          <div className="bg-blue-50/60 border border-blue-100 rounded-xl p-3.5 mb-5 flex items-start gap-3 text-left">
            <Info size={18} className="text-[#2C67B0] shrink-0 mt-0.5" />
            <p className="text-xs text-blue-900 leading-relaxed">
              <strong>Nota de acceso:</strong> No necesitas ingresar usuario ni contraseña. Al ser revisada y aprobada tu solicitud, el administrador te asignará tus credenciales oficiales de acceso.
            </p>
          </div>

          {/* MENSAJE DE ERROR */}
          {error && (
            <div className="mb-5 p-3.5 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2.5 text-red-700 text-sm animate-fadeIn">
              <AlertCircle size={18} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Honeypot field (invisible para humanos, trampa para bots) */}
            <input
              type="text"
              name="website"
              value={formData.website}
              onChange={handleChange}
              tabIndex="-1"
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
              style={{ display: "none" }}
            />

            {/* NOMBRE COMPLETO */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Nombre Completo / Contacto <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <User size={18} />
                </div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  maxLength={150}
                  placeholder="Ej: Laura Sofía Mendoza"
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7FB8D9] focus:border-transparent transition-all text-sm"
                />
              </div>
            </div>

            {/* CORREO ELECTRÓNICO */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Correo Electrónico Corporativo / Institucional <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  maxLength={150}
                  placeholder="ejemplo@empresa.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7FB8D9] focus:border-transparent transition-all text-sm"
                />
              </div>
            </div>

            {/* FILA: EMPRESA Y TELÉFONO */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Organización / Empresa
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                    <Building size={18} />
                  </div>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    maxLength={150}
                    placeholder="Nombre de la entidad"
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7FB8D9] focus:border-transparent transition-all text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Teléfono / WhatsApp
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                    <Phone size={18} />
                  </div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    maxLength={50}
                    placeholder="+57 300 123 4567"
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7FB8D9] focus:border-transparent transition-all text-sm"
                  />
                </div>
              </div>
            </div>

            {/* CARGO / FUNCIÓN */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Cargo / Rol en la Organización
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <Briefcase size={18} />
                </div>
                <input
                  type="text"
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  maxLength={100}
                  placeholder="Ej: Coordinador de Sostenibilidad / Representante"
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7FB8D9] focus:border-transparent transition-all text-sm"
                />
              </div>
            </div>

            {/* MOTIVO / JUSTIFICACIÓN */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Motivo de la Solicitud / Observaciones
              </label>
              <div className="relative">
                <div className="absolute top-3 left-3.5 pointer-events-none text-gray-400">
                  <FileText size={18} />
                </div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={3}
                  maxLength={1000}
                  placeholder="Describe brevemente por qué requieres acceso a la plataforma o proyectos vinculados..."
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7FB8D9] focus:border-transparent transition-all text-sm resize-none"
                />
              </div>
            </div>

            {/* BOTÓN SUBMIT */}
            <button
              type="submit"
              disabled={isLoading || isCooldown}
              className="w-full py-3.5 px-6 rounded-xl text-white font-bold transition-all shadow-md hover:shadow-lg active:scale-95 flex items-center justify-center gap-2 group disabled:opacity-60 disabled:cursor-not-allowed mt-2"
              style={{ backgroundColor: BRAND.blue }}
            >
              {isLoading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  <span>Enviando solicitud...</span>
                </>
              ) : (
                <>
                  <span>Enviar Solicitud de Acceso</span>
                  <ArrowRight
                    size={18}
                    className="transform group-hover:translate-x-1 transition-transform"
                  />
                </>
              )}
            </button>
          </form>

          {/* FOOTER HACIA LOGIN */}
          <div className="mt-6 text-center text-sm text-gray-500">
            ¿Ya tienes una cuenta activa?{" "}
            <Link
              to="/login"
              className="font-bold text-[#2C67B0] hover:text-[#005380] transition-colors underline"
            >
              Inicia sesión aquí
            </Link>
          </div>
        </div>
      </div>

      {/* MODAL DE CONFIRMACIÓN DE SOLICITUD */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#005380]/60 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-6 sm:p-8 text-center relative overflow-hidden">
            <div
              className="absolute top-0 left-0 w-full h-2"
              style={{ backgroundColor: BRAND.green }}
            ></div>

            <div className="flex justify-center mb-5">
              <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center text-green-600 shadow-inner">
                <CheckCircle size={36} />
              </div>
            </div>

            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              ¡Solicitud Recibida!
            </h3>

            <p className="text-gray-600 text-sm mb-5 leading-relaxed">
              Tu solicitud de acceso ha sido registrada exitosamente. El equipo de administración revisará la información de tu organización y se pondrá en contacto contigo una vez sea generada y habilitada tu cuenta.
            </p>

            <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-200/70 text-xs text-gray-500 text-left mb-6 flex items-start gap-2.5">
              <ShieldCheck size={18} className="text-[#2C67B0] shrink-0 mt-0.5" />
              <span>
                Para garantizar la seguridad de la plataforma, un administrador creará directamente tu usuario y contraseña institucional.
              </span>
            </div>

            <button
              onClick={() => navigate("/login")}
              className="w-full py-3.5 px-6 rounded-xl text-white font-bold transition-all shadow-md hover:shadow-lg active:scale-95"
              style={{ backgroundColor: BRAND.blue }}
            >
              Entendido, ir al inicio de sesión
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
