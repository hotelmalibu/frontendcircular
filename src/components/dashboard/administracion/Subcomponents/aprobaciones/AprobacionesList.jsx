import clientLogger from "../../../../../utils/clientLogger";
import React, { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import {
  getUsers,
  updateUserStatus,
  getRoles,
  getRegistrationRequests,
  updateRegistrationRequestStatus
} from "../../../../../api/auth";
import { createUser } from "../../../../../api/users";
import {
  CheckCircle,
  XCircle,
  User,
  Shield,
  Search,
  AlertCircle,
  Calendar,
  UserX,
  Unlock,
  Building,
  Phone,
  Briefcase,
  FileText,
  Key,
  Copy,
  Eye,
  EyeOff,
  Sparkles,
  UserPlus,
  Inbox,
  Loader2,
  Check
} from "lucide-react";
import { toast } from "react-hot-toast";
import FeedbackModal from "../../../../common/FeedbackModal";

// --- PALETA DE COLORES VISIÓN CIRCULAR ---
const BRAND = {
  blue: "#2C67B0",       // Azul Principal
  darkBlue: "#005380",   // Azul Logo/Profundo
  lightBlue: "#7FB8D9",  // Azul Claro
  green: "#B1D357",      // Verde Principal (Claro)
  darkGreen: "#8CB200",  // Verde Secundario
  orange: "#E15200",     // Naranja (Alertas)
  yellow: "#E8AD00",     // Amarillo
  gray: "#6B7280",
};

/**
 * Función para generar contraseña segura aleatoria
 */
function generateSecurePassword(length = 14) {
  const upper = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const lower = "abcdefghijkmnopqrstuvwxyz";
  const numbers = "23456789";
  const symbols = "!@#$%&*_-+=";
  const all = upper + lower + numbers + symbols;

  let password = "";
  password += upper[Math.floor(Math.random() * upper.length)];
  password += lower[Math.floor(Math.random() * lower.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += symbols[Math.floor(Math.random() * symbols.length)];

  for (let i = password.length; i < length; i++) {
    password += all[Math.floor(Math.random() * all.length)];
  }

  return password
    .split("")
    .sort(() => 0.5 - Math.random())
    .join("");
}

export default function AprobacionesList() {
  // Sección activa: "solicitudes" (Pre-registro) o "usuarios" (Cuentas creadas)
  const [activeTab, setActiveTab] = useState("solicitudes");

  // Estado de Solicitudes de Registro (Pre-registro público)
  const [requests, setRequests] = useState([]);
  const [loadingRequests, setLoadingRequests] = useState(true);
  const [requestFilter, setRequestFilter] = useState("Todos");
  const [requestSearch, setRequestSearch] = useState("");

  // Estado de Usuarios del Sistema (Cuentas creadas)
  const [solicitudes, setSolicitudes] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [filterStatus, setFilterStatus] = useState("Todos");
  const [userSearch, setUserSearch] = useState("");

  // Roles disponibles para crear cuentas
  const [roles, setRoles] = useState([]);

  // Modal para Aprobar Solicitud y Crear Credenciales
  const [activationModal, setActivationModal] = useState({
    isOpen: false,
    request: null,
    formData: {
      name: "",
      email: "",
      password: "",
      role_id: "",
    },
    showPassword: false,
    copied: false,
    submitting: false,
    error: "",
  });

  // Modal de confirmación de suspensión
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    userId: null,
    action: null,
    userName: "",
  });

  // Modal de confirmación de rechazo de solicitud
  const [rejectModal, setRejectModal] = useState({
    isOpen: false,
    requestId: null,
    applicantName: "",
    submitting: false,
  });

  // Feedback modal
  const [feedback, setFeedback] = useState({
    isOpen: false,
    type: "success",
    title: "",
    message: "",
  });

  // Cargar Solicitudes de Registro
  const fetchRequests = useCallback(async () => {
    setLoadingRequests(true);
    try {
      const res = await getRegistrationRequests();
      const items = Array.isArray(res.data)
        ? res.data
        : res.data?.data || res.data?.items || [];
      setRequests(items);
    } catch (err) {
      clientLogger.error("Error al cargar solicitudes de registro:", err);
      // No bloquear la interfaz si la tabla aún no se ha migrado en Laragon
      setRequests([]);
    } finally {
      setLoadingRequests(false);
    }
  }, []);

  // Cargar Usuarios
  const fetchUsers = useCallback(async () => {
    setLoadingUsers(true);
    try {
      const res = await getUsers();
      const items = Array.isArray(res.data) ? res.data : res.data?.data || [];
      setSolicitudes(items);
    } catch (err) {
      clientLogger.error("Error fetching users:", err);
      setSolicitudes([]);
    } finally {
      setLoadingUsers(false);
    }
  }, []);

  // Cargar Roles para asignación
  const fetchRolesList = useCallback(async () => {
    try {
      const res = await getRoles();
      let rolesArr = [];
      if (Array.isArray(res.data)) {
        rolesArr = res.data;
      } else if (res.data?.data) {
        rolesArr = Array.isArray(res.data.data)
          ? res.data.data
          : res.data.data.items || [];
      }
      setRoles(rolesArr);
    } catch (err) {
      clientLogger.error("Error fetching roles:", err);
    }
  }, []);

  useEffect(() => {
    fetchRequests();
    fetchUsers();
    fetchRolesList();
  }, [fetchRequests, fetchUsers, fetchRolesList]);

  // ABRIR MODAL DE ACTIVACIÓN Y CREACIÓN DE CUENTA
  const openActivationModal = (req) => {
    const initialPass = generateSecurePassword(14);
    // Rol por defecto: buscar 'afiliado' o el último rol
    const defaultRole =
      roles.find((r) => r.name.toLowerCase().includes("afiliado"))?.id ||
      (roles.length > 0 ? roles[roles.length - 1].id : "");

    setActivationModal({
      isOpen: true,
      request: req,
      formData: {
        name: req.name || "",
        email: req.email || "",
        password: initialPass,
        role_id: defaultRole,
      },
      showPassword: true,
      copied: false,
      submitting: false,
      error: "",
    });
  };

  const handleGeneratePassword = () => {
    const newPass = generateSecurePassword(14);
    setActivationModal((prev) => ({
      ...prev,
      formData: { ...prev.formData, password: newPass },
      copied: false,
    }));
  };

  const handleCopyCredentials = () => {
    const textToCopy = `Acceso a Visión Circular:\nUsuario / Correo: ${activationModal.formData.email}\nContraseña Temporal: ${activationModal.formData.password}\nEnlace de acceso: ${window.location.origin}/login`;
    navigator.clipboard
      .writeText(textToCopy)
      .then(() => {
        setActivationModal((prev) => ({ ...prev, copied: true }));
        toast.success("Credenciales copiadas al portapapeles", { icon: "📋" });
        setTimeout(() => {
          setActivationModal((prev) => ({ ...prev, copied: false }));
        }, 3000);
      })
      .catch((err) => {
        clientLogger.error("Error al copiar al portapapeles:", err);
        toast.error("No se pudo copiar automáticamente");
      });
  };

  // SUBMIT DE CREACIÓN DE CUENTA
  const handleSubmitActivation = async (e) => {
    e.preventDefault();
    const { request, formData } = activationModal;

    if (!formData.name.trim() || formData.name.trim().length < 3) {
      setActivationModal((prev) => ({
        ...prev,
        error: "El nombre completo debe tener al menos 3 caracteres.",
      }));
      return;
    }

    if (!formData.email.trim()) {
      setActivationModal((prev) => ({
        ...prev,
        error: "Debes asignar un correo electrónico de acceso.",
      }));
      return;
    }

    if (!formData.password || formData.password.length < 8) {
      setActivationModal((prev) => ({
        ...prev,
        error: "La contraseña asignada debe tener al menos 8 caracteres.",
      }));
      return;
    }

    if (!formData.role_id) {
      setActivationModal((prev) => ({
        ...prev,
        error: "Debes seleccionar un rol para el nuevo usuario.",
      }));
      return;
    }

    setActivationModal((prev) => ({ ...prev, submitting: true, error: "" }));

    try {
      // 1. Crear el usuario en el backend (vía endpoint de administrador)
      const userRes = await createUser({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
        password_confirmation: formData.password,
        role_id: parseInt(formData.role_id, 10),
      });

      const newUserId =
        userRes.data?.data?.user?.id || userRes.data?.user?.id || null;

      // 2. Marcar la solicitud de registro como aprobada
      try {
        await updateRegistrationRequestStatus(request.id, {
          status: "approved",
          approved_user_id: newUserId,
          admin_notes: `Cuenta activada por el administrador con rol ID ${formData.role_id}.`,
        });
      } catch (reqErr) {
        clientLogger.error("Aviso: no se pudo actualizar el estado de la solicitud:", reqErr);
      }

      setActivationModal((prev) => ({ ...prev, isOpen: false }));
      toast.success("¡Cuenta creada y activada exitosamente!", { duration: 5000 });

      setFeedback({
        isOpen: true,
        type: "success",
        title: "¡Cuenta Creada Exitosamente!",
        message: `El usuario ${formData.name} ha sido creado con acceso oficial. Recuerda compartirle sus credenciales seguras.`,
      });

      // Refrescar ambas listas
      await fetchRequests();
      await fetchUsers();
    } catch (err) {
      clientLogger.error("Error al crear la cuenta:", err);
      const msg =
        err.response?.data?.message ||
        "No se pudo crear la cuenta de usuario. Verifica si el correo ya está registrado.";
      setActivationModal((prev) => ({ ...prev, error: msg, submitting: false }));
    }
  };

  // RECHAZAR SOLICITUD
  const openRejectModal = (req) => {
    setRejectModal({
      isOpen: true,
      requestId: req.id,
      applicantName: req.name,
      submitting: false,
    });
  };

  const handleConfirmReject = async () => {
    if (!rejectModal.requestId) return;
    setRejectModal((prev) => ({ ...prev, submitting: true }));
    try {
      await updateRegistrationRequestStatus(rejectModal.requestId, {
        status: "rejected",
        admin_notes: "Solicitud rechazada por el administrador.",
      });
      toast.success("Solicitud rechazada");
      setRejectModal({
        isOpen: false,
        requestId: null,
        applicantName: "",
        submitting: false,
      });
      await fetchRequests();
    } catch (err) {
      clientLogger.error("Error al rechazar solicitud:", err);
      toast.error("Error al actualizar la solicitud");
      setRejectModal((prev) => ({ ...prev, submitting: false }));
    }
  };

  // ACCIONES EN USUARIOS EXISTENTES
  const handleUserAction = async (userId, newStatus) => {
    try {
      await updateUserStatus(userId, newStatus);
      await fetchUsers();

      let title = "Operación Exitosa";
      let msg = "Estado actualizado correctamente.";
      let type = "success";

      if (newStatus === "active") {
        title = "¡Usuario Habilitado!";
        msg = "El usuario ahora tiene acceso activo al sistema.";
      } else if (newStatus === "suspended") {
        title = "Usuario Suspendido";
        msg = "El acceso del usuario ha sido revocado.";
        type = "warning";
      } else if (newStatus === "rejected") {
        title = "Usuario Rechazado";
        msg = "La cuenta ha sido rechazada.";
        type = "error";
      }

      setFeedback({
        isOpen: true,
        type,
        title,
        message: msg,
      });
    } catch (err) {
      clientLogger.error("Error al cambiar estado de usuario:", err);
      setFeedback({
        isOpen: true,
        type: "error",
        title: "Error",
        message:
          "Error al procesar la solicitud: " +
          (err.response?.data?.message || err.message),
      });
    }
  };

  const openSuspendConfirmation = (user) => {
    setConfirmModal({
      isOpen: true,
      userId: user.id,
      action: "suspend",
      userName: user.name,
    });
  };

  const handleConfirmSuspend = () => {
    if (confirmModal.action === "suspend" && confirmModal.userId) {
      handleUserAction(confirmModal.userId, "suspended");
    }
    setConfirmModal({
      isOpen: false,
      userId: null,
      action: null,
      userName: "",
    });
  };

  // ESTILOS POR ESTADO
  const getStatusStyles = (status) => {
    switch (status) {
      case "pending":
      case "Pendiente":
        return {
          bg: "#FFFBEB",
          text: BRAND.yellow,
          label: "Pendiente",
          icon: <AlertCircle size={14} />,
        };
      case "approved":
      case "active":
      case "Aprobado":
        return {
          bg: "#F0FDF4",
          text: BRAND.darkGreen,
          label: "Aprobado / Activo",
          icon: <CheckCircle size={14} />,
        };
      case "rejected":
      case "Rechazado":
        return {
          bg: "#FEF2F2",
          text: BRAND.orange,
          label: "Rechazado",
          icon: <XCircle size={14} />,
        };
      case "suspended":
      case "Suspendido":
        return {
          bg: "#FFF1F2",
          text: "#BE123C",
          label: "Suspendido",
          icon: <UserX size={14} />,
        };
      default:
        return {
          bg: "#F3F4F6",
          text: BRAND.gray,
          label: status,
          icon: null,
        };
    }
  };

  // FILTRADO DE SOLICITUDES
  const filteredRequests = requests.filter((r) => {
    if (requestFilter !== "Todos" && r.status !== requestFilter.toLowerCase()) {
      return false;
    }
    if (requestSearch.trim()) {
      const q = requestSearch.toLowerCase();
      const matchName = r.name?.toLowerCase().includes(q);
      const matchEmail = r.email?.toLowerCase().includes(q);
      const matchCompany = r.company?.toLowerCase().includes(q);
      return matchName || matchEmail || matchCompany;
    }
    return true;
  });

  // FILTRADO DE USUARIOS EXISTENTES
  const filteredUsers = solicitudes.filter((u) => {
    if (filterStatus === "Pendiente" && u.status !== "pending") return false;
    if (filterStatus === "Aprobado" && u.status !== "active") return false;
    if (filterStatus === "Rechazado" && u.status !== "rejected") return false;
    if (filterStatus === "Suspendido" && u.status !== "suspended") return false;

    if (userSearch.trim()) {
      const q = userSearch.toLowerCase();
      const matchName = u.name?.toLowerCase().includes(q);
      const matchEmail = u.email?.toLowerCase().includes(q);
      return matchName || matchEmail;
    }
    return true;
  });

  return (
    <div className="animate-fade-in-up">
      {/* ENCABEZADO PRINCIPAL */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Centro de Aprobaciones y Accesos
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Gestiona solicitudes de acceso de organizaciones y administra los usuarios del sistema
          </p>
        </div>

        {/* CONTADOR DE PENDIENTES */}
        {requests.filter((r) => r.status === "pending").length > 0 && (
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
            {requests.filter((r) => r.status === "pending").length} Solicitud(es) de acceso pendiente(s)
          </div>
        )}
      </div>

      {/* TABS DE SELECCIÓN DE VISTA */}
      <div className="flex border-b border-gray-200 mb-6 gap-6">
        <button
          onClick={() => setActiveTab("solicitudes")}
          className={`pb-3 text-sm font-bold flex items-center gap-2 transition-all relative ${
            activeTab === "solicitudes"
              ? "text-[#2C67B0] border-b-2 border-[#2C67B0]"
              : "text-gray-500 hover:text-gray-800"
          }`}
        >
          <Inbox size={18} />
          <span>Solicitudes de Registro (Pre-registro)</span>
          {requests.filter((r) => r.status === "pending").length > 0 && (
            <span className="ml-1 px-2 py-0.5 rounded-full text-xs bg-[#2C67B0] text-white">
              {requests.filter((r) => r.status === "pending").length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab("usuarios")}
          className={`pb-3 text-sm font-bold flex items-center gap-2 transition-all relative ${
            activeTab === "usuarios"
              ? "text-[#2C67B0] border-b-2 border-[#2C67B0]"
              : "text-gray-500 hover:text-gray-800"
          }`}
        >
          <User size={18} />
          <span>Usuarios del Sistema ({solicitudes.length})</span>
        </button>
      </div>

      {/* ========================================================
          VISTA 1: SOLICITUDES DE REGISTRO (PRE-REGISTRO PÚBLICO)
         ======================================================== */}
      {activeTab === "solicitudes" && (
        <div>
          {/* Filtros y Búsqueda */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-6 flex flex-col lg:flex-row gap-4 justify-between items-center">
            {/* Tabs de Filtro de Estado */}
            <div className="flex gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 no-scrollbar">
              {["Todos", "pending", "approved", "rejected"].map((st) => {
                const label =
                  st === "Todos"
                    ? "Todos"
                    : st === "pending"
                    ? "Pendientes"
                    : st === "approved"
                    ? "Aprobados"
                    : "Rechazados";
                return (
                  <button
                    key={st}
                    onClick={() => setRequestFilter(st)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition whitespace-nowrap ${
                      requestFilter === st
                        ? "bg-blue-50 text-blue-700 shadow-sm ring-1 ring-blue-200"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Input de Búsqueda */}
            <div className="relative w-full lg:w-80">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Buscar por nombre, correo, empresa..."
                value={requestSearch}
                onChange={(e) => setRequestSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#7FB8D9] focus:border-transparent outline-none transition-all text-sm"
              />
            </div>
          </div>

          {/* LISTA DE SOLICITUDES */}
          {loadingRequests ? (
            <div className="flex justify-center p-12">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
            </div>
          ) : filteredRequests.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-gray-200 p-8">
              <div className="w-14 h-14 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-3">
                <Inbox size={26} />
              </div>
              <h3 className="text-base font-bold text-gray-800">
                No hay solicitudes de registro en esta categoría
              </h3>
              <p className="text-gray-500 text-sm mt-1 max-w-md mx-auto">
                Cuando una organización o usuario diligencie el formulario público de solicitud de acceso, aparecerá aquí para que asignes sus credenciales y rol.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredRequests.map((r) => {
                const styles = getStatusStyles(r.status);

                return (
                  <div
                    key={r.id}
                    className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md border border-gray-100 transition-all duration-200 relative overflow-hidden"
                  >
                    {/* Borde lateral de estado */}
                    <div
                      className="absolute left-0 top-0 bottom-0 w-1.5"
                      style={{ backgroundColor: styles.text }}
                    ></div>

                    <div className="flex flex-col lg:flex-row gap-6 pl-3">
                      {/* Información Principal de la Solicitud */}
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-gray-100 text-gray-600">
                              SOLICITUD DE ACCESO
                            </span>
                            <span className="text-xs text-gray-400 flex items-center gap-1">
                              <Calendar size={12} />
                              {r.created_at
                                ? new Date(r.created_at).toLocaleDateString() +
                                  " " +
                                  new Date(r.created_at).toLocaleTimeString([], {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  })
                                : "Reciente"}
                            </span>
                          </div>
                        </div>

                        <h3 className="text-lg font-bold text-gray-800 mb-2">
                          {r.name}
                        </h3>

                        {/* Tarjeta de Datos */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-6 text-sm text-gray-600 bg-gray-50/80 p-3.5 rounded-xl border border-gray-100 mb-3">
                          <div className="flex items-center gap-2">
                            <User size={15} className="text-gray-400 shrink-0" />
                            <span className="break-all">
                              <strong>Email:</strong> {r.email}
                            </span>
                          </div>

                          {r.company && (
                            <div className="flex items-center gap-2">
                              <Building size={15} className="text-gray-400 shrink-0" />
                              <span>
                                <strong>Organización:</strong> {r.company}
                              </span>
                            </div>
                          )}

                          {r.phone && (
                            <div className="flex items-center gap-2">
                              <Phone size={15} className="text-gray-400 shrink-0" />
                              <span>
                                <strong>Teléfono:</strong> {r.phone}
                              </span>
                            </div>
                          )}

                          {r.position && (
                            <div className="flex items-center gap-2">
                              <Briefcase size={15} className="text-gray-400 shrink-0" />
                              <span>
                                <strong>Cargo:</strong> {r.position}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Motivo / Mensaje si existe */}
                        {r.message && (
                          <div className="text-xs text-gray-600 bg-blue-50/40 p-3 rounded-xl border border-blue-100/60 flex items-start gap-2">
                            <FileText size={14} className="text-[#2C67B0] shrink-0 mt-0.5" />
                            <p className="italic">"{r.message}"</p>
                          </div>
                        )}
                      </div>

                      {/* Columna de Acción y Estado */}
                      <div className="flex flex-col justify-between items-end gap-4 min-w-[220px] border-t lg:border-t-0 lg:border-l border-gray-100 pt-4 lg:pt-0 lg:pl-6">
                        <div className="flex items-center gap-2 self-start lg:self-end">
                          <span className="text-xs text-gray-500">Estado:</span>
                          <span
                            className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold"
                            style={{
                              backgroundColor: styles.bg,
                              color: styles.text,
                            }}
                          >
                            {styles.icon}
                            {styles.label}
                          </span>
                        </div>

                        {/* ACCIONES PARA SOLICITUD PENDIENTE */}
                        {r.status === "pending" && (
                          <div className="flex flex-col gap-2 w-full">
                            <button
                              onClick={() => openActivationModal(r)}
                              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-xl hover:bg-green-700 transition shadow-sm text-sm font-bold"
                            >
                              <UserPlus size={16} />
                              <span>Aprobar y Crear Cuenta</span>
                            </button>

                            <button
                              onClick={() => openRejectModal(r)}
                              className="w-full flex items-center justify-center gap-2 px-3 py-1.5 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition text-xs font-semibold"
                            >
                              <XCircle size={14} />
                              <span>Rechazar Solicitud</span>
                            </button>
                          </div>
                        )}

                        {/* SOLICITUD YA APROBADA */}
                        {r.status === "approved" && (
                          <div className="text-right">
                            <span className="inline-flex items-center gap-1.5 text-xs text-green-700 font-bold bg-green-50 px-3 py-1.5 rounded-xl border border-green-200">
                              <CheckCircle size={14} /> Cuenta Aprovisionada
                            </span>
                          </div>
                        )}

                        {/* SOLICITUD RECHAZADA */}
                        {r.status === "rejected" && (
                          <button
                            onClick={() => openActivationModal(r)}
                            className="text-xs text-blue-600 hover:text-blue-800 underline font-semibold"
                          >
                            Reconsiderar y Crear Cuenta
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ========================================================
          VISTA 2: USUARIOS EXISTENTES DEL SISTEMA
         ======================================================== */}
      {activeTab === "usuarios" && (
        <div>
          {/* Filtros y Búsqueda */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-6 flex flex-col lg:flex-row gap-4 justify-between items-center">
            <div className="flex gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 no-scrollbar">
              {["Todos", "Pendiente", "Aprobado", "Rechazado", "Suspendido"].map(
                (status) => (
                  <button
                    key={status}
                    onClick={() => setFilterStatus(status)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition whitespace-nowrap ${
                      filterStatus === status
                        ? "bg-blue-50 text-blue-700 shadow-sm ring-1 ring-blue-200"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {status}
                  </button>
                )
              )}
            </div>

            <div className="relative w-full lg:w-80">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Buscar usuario por nombre o correo..."
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#7FB8D9] focus:border-transparent outline-none transition-all text-sm"
              />
            </div>
          </div>

          {/* LISTA DE USUARIOS */}
          {loadingUsers ? (
            <div className="flex justify-center p-12">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-gray-200">
              <p className="text-gray-500">No hay usuarios en esta categoría.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredUsers.map((s) => {
                const styles = getStatusStyles(s.status);

                return (
                  <div
                    key={s.id}
                    className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md border border-gray-100 transition-all duration-200 relative overflow-hidden"
                  >
                    <div
                      className="absolute left-0 top-0 bottom-0 w-1.5"
                      style={{ backgroundColor: styles.text }}
                    ></div>

                    <div className="flex flex-col lg:flex-row gap-6 pl-3">
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-gray-100 text-gray-500">
                              USUARIO REGISTRADO
                            </span>
                            <span className="text-xs text-gray-400 flex items-center gap-1">
                              <Calendar size={12} />{" "}
                              {s.created_at
                                ? new Date(s.created_at).toLocaleDateString()
                                : "-"}
                            </span>
                          </div>
                        </div>

                        <h2 className="text-lg font-bold text-gray-800 mb-3">
                          {s.name}
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-8 text-sm text-gray-600 bg-gray-50 p-3 rounded-xl border border-gray-100">
                          <div className="flex items-start gap-2">
                            <User size={16} className="text-gray-400 mt-0.5 shrink-0" />
                            <span className="break-all">
                              <strong>Email:</strong> {s.email}
                            </span>
                          </div>
                          <div className="flex items-start gap-2">
                            <Shield size={16} className="text-gray-400 mt-0.5 shrink-0" />
                            <span>
                              <strong>Rol:</strong>{" "}
                              {s.roles?.[0]?.name || "Sin rol"}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col justify-between items-end gap-4 min-w-[200px] border-t lg:border-t-0 lg:border-l border-gray-100 pt-4 lg:pt-0 lg:pl-6">
                        <div className="flex items-center gap-2 self-start lg:self-end">
                          <span className="text-xs text-gray-500">Estado:</span>
                          <span
                            className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold"
                            style={{
                              backgroundColor: styles.bg,
                              color: styles.text,
                            }}
                          >
                            {styles.icon}
                            {styles.label}
                          </span>
                        </div>

                        {s.status === "pending" && (
                          <div className="flex flex-col gap-2 w-full">
                            <button
                              onClick={() => handleUserAction(s.id, "active")}
                              className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-green-50 border border-green-100 text-green-700 rounded-xl hover:bg-green-600 hover:text-white transition shadow-sm text-sm font-bold"
                            >
                              <CheckCircle size={16} /> Activar
                            </button>
                            <button
                              onClick={() => handleUserAction(s.id, "rejected")}
                              className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-50 border border-red-100 text-red-700 rounded-xl hover:bg-red-600 hover:text-white transition shadow-sm text-sm font-bold"
                            >
                              <XCircle size={16} /> Rechazar
                            </button>
                          </div>
                        )}

                        {s.status === "active" && (
                          <div className="flex flex-col gap-2 w-full">
                            {s.lockout_until &&
                            new Date(s.lockout_until) > new Date() ? (
                              <button
                                onClick={() => handleUserAction(s.id, "active")}
                                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-orange-50 border border-orange-100 text-orange-700 rounded-lg hover:bg-orange-600 hover:text-white transition shadow-sm text-sm font-bold"
                              >
                                <Unlock size={16} /> Desbloquear
                              </button>
                            ) : (
                              <button
                                onClick={() => openSuspendConfirmation(s)}
                                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-50 border border-red-100 text-red-700 rounded-lg hover:bg-red-600 hover:text-white transition shadow-sm text-sm font-bold"
                              >
                                <UserX size={16} /> Suspender
                              </button>
                            )}
                          </div>
                        )}

                        {s.status === "rejected" && (
                          <div className="flex flex-col gap-2 w-full">
                            <button
                              onClick={() => handleUserAction(s.id, "pending")}
                              className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-yellow-50 border border-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-600 hover:text-white transition shadow-sm text-sm font-bold"
                            >
                              <AlertCircle size={16} /> Mover a Pendiente
                            </button>
                          </div>
                        )}

                        {s.status === "suspended" && (
                          <div className="flex flex-col gap-2 w-full">
                            <button
                              onClick={() => handleUserAction(s.id, "active")}
                              className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-green-50 border border-green-100 text-green-700 rounded-lg hover:bg-green-600 hover:text-white transition shadow-sm text-sm font-bold"
                            >
                              <CheckCircle size={16} /> Reactivar Cuenta
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ========================================================
          MODAL DE ACTIVACIÓN: ASIGNAR USUARIO, CONTRASEÑA Y ROL
         ======================================================== */}
      {activationModal.isOpen &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 sm:p-8 relative max-h-[92vh] overflow-y-auto">
              <div
                className="absolute top-0 left-0 right-0 h-2 rounded-t-2xl"
                style={{ backgroundColor: BRAND.blue }}
              ></div>

              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    <UserPlus className="text-[#2C67B0]" size={22} />
                    Aprobar Solicitud y Crear Cuenta
                  </h3>
                  <p className="text-gray-500 text-xs mt-1">
                    Como administrador, asigna el usuario, contraseña y rol con los que esta persona accederá a la plataforma.
                  </p>
                </div>
              </div>

              {/* ERROR EN EL MODAL */}
              {activationModal.error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle size={16} className="shrink-0" />
                  <span>{activationModal.error}</span>
                </div>
              )}

              <form onSubmit={handleSubmitActivation} className="space-y-4">
                {/* NOMBRE */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Nombre Completo
                  </label>
                  <input
                    type="text"
                    value={activationModal.formData.name}
                    onChange={(e) =>
                      setActivationModal((prev) => ({
                        ...prev,
                        formData: { ...prev.formData, name: e.target.value },
                      }))
                    }
                    required
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7FB8D9]"
                  />
                </div>

                {/* CORREO / USUARIO */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Correo de Acceso (Usuario)
                  </label>
                  <input
                    type="email"
                    value={activationModal.formData.email}
                    onChange={(e) =>
                      setActivationModal((prev) => ({
                        ...prev,
                        formData: { ...prev.formData, email: e.target.value },
                      }))
                    }
                    required
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7FB8D9]"
                  />
                </div>

                {/* CONTRASEÑA CON GENERADOR SEGURO */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Contraseña Asignada
                    </label>
                    <button
                      type="button"
                      onClick={handleGeneratePassword}
                      className="text-xs text-[#2C67B0] hover:text-[#005380] font-bold flex items-center gap-1 transition-colors"
                    >
                      <Sparkles size={13} /> Generar Contraseña Segura
                    </button>
                  </div>

                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <Key size={16} />
                    </div>
                    <input
                      type={activationModal.showPassword ? "text" : "password"}
                      value={activationModal.formData.password}
                      onChange={(e) =>
                        setActivationModal((prev) => ({
                          ...prev,
                          formData: { ...prev.formData, password: e.target.value },
                        }))
                      }
                      required
                      placeholder="Mínimo 8 caracteres"
                      className="w-full pl-9 pr-20 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7FB8D9]"
                    />
                    <div className="absolute inset-y-0 right-0 flex items-center pr-2 gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          setActivationModal((prev) => ({
                            ...prev,
                            showPassword: !prev.showPassword,
                          }))
                        }
                        className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg"
                        title={
                          activationModal.showPassword
                            ? "Ocultar contraseña"
                            : "Ver contraseña"
                        }
                      >
                        {activationModal.showPassword ? (
                          <EyeOff size={16} />
                        ) : (
                          <Eye size={16} />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* BOTÓN COPIAR CREDENCIALES */}
                  <div className="mt-2 flex items-center justify-between">
                    <p className="text-[11px] text-gray-400">
                      Generada con alta entropía (mayúsculas, números y símbolos).
                    </p>
                    <button
                      type="button"
                      onClick={handleCopyCredentials}
                      className={`text-xs px-2.5 py-1 rounded-lg border font-semibold flex items-center gap-1 transition ${
                        activationModal.copied
                          ? "bg-green-50 text-green-700 border-green-200"
                          : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                      }`}
                    >
                      {activationModal.copied ? (
                        <>
                          <Check size={12} className="text-green-600" /> Copiado
                        </>
                      ) : (
                        <>
                          <Copy size={12} /> Copiar Credenciales
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* SELECCIÓN DE ROL */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Rol del Sistema
                  </label>
                  <select
                    value={activationModal.formData.role_id}
                    onChange={(e) =>
                      setActivationModal((prev) => ({
                        ...prev,
                        formData: { ...prev.formData, role_id: e.target.value },
                      }))
                    }
                    required
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7FB8D9]"
                  >
                    <option value="">-- Seleccionar Rol --</option>
                    {roles.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name} {r.description ? `(${r.description})` : ""}
                      </option>
                    ))}
                  </select>
                </div>

                {/* BOTONES DE ACCIÓN */}
                <div className="flex gap-3 pt-4 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() =>
                      setActivationModal((prev) => ({ ...prev, isOpen: false }))
                    }
                    className="flex-1 py-2.5 px-4 rounded-xl border border-gray-200 text-gray-600 font-bold hover:bg-gray-50 text-sm"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={activationModal.submitting}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-green-600 text-white font-bold hover:bg-green-700 transition text-sm flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {activationModal.submitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        <span>Creando cuenta...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle size={16} />
                        <span>Crear Cuenta y Activar</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>,
          document.body
        )}

      {/* ========================================================
          MODAL DE CONFIRMACIÓN DE RECHAZO DE SOLICITUD
         ======================================================== */}
      {rejectModal.isOpen &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4 text-red-600">
                <XCircle size={26} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                ¿Rechazar Solicitud de Acceso?
              </h3>
              <p className="text-gray-500 text-sm mb-6">
                Estás a punto de rechazar la solicitud de{" "}
                <strong>{rejectModal.applicantName}</strong>. No se creará ninguna cuenta en el sistema.
              </p>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setRejectModal({
                      isOpen: false,
                      requestId: null,
                      applicantName: "",
                      submitting: false,
                    })
                  }
                  className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-bold text-sm hover:bg-gray-50"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleConfirmReject}
                  disabled={rejectModal.submitting}
                  className="flex-1 py-2.5 rounded-xl bg-red-600 text-white font-bold text-sm hover:bg-red-700 transition"
                >
                  {rejectModal.submitting ? "Rechazando..." : "Sí, Rechazar"}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* ========================================================
          MODAL DE CONFIRMACIÓN DE SUSPENSIÓN DE USUARIO
         ======================================================== */}
      {confirmModal.isOpen &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4 text-red-600">
                <UserX size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                ¿Suspender Usuario?
              </h3>
              <p className="text-gray-500 text-sm mb-6">
                Estás a punto de suspender la cuenta de{" "}
                <strong>{confirmModal.userName}</strong>. El usuario perderá el acceso al sistema hasta que sea reactivado.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() =>
                    setConfirmModal({
                      isOpen: false,
                      userId: null,
                      action: null,
                      userName: "",
                    })
                  }
                  className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-bold text-sm hover:bg-gray-50"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleConfirmSuspend}
                  className="flex-1 py-2.5 rounded-xl bg-red-600 text-white font-bold text-sm hover:bg-red-700 transition"
                >
                  Confirmar Suspensión
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* FEEDBACK MODAL */}
      <FeedbackModal
        isOpen={feedback.isOpen}
        type={feedback.type}
        title={feedback.title}
        message={feedback.message}
        onClose={() => setFeedback({ ...feedback, isOpen: false })}
        autoClose={3500}
      />
    </div>
  );
}
