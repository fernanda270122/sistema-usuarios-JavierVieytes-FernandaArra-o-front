import { useState, useContext, createContext } from "react";

const API_URL = "http://localhost:3000/api";

// ─── AUTH CONTEXT ──────────────────────────────────────────────────────────
const AuthContext = createContext(null);
const useAuth = () => useContext(AuthContext);

function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("user")); } catch { return null; }
  });
  const [token, setToken] = useState(() => localStorage.getItem("token") || null);

  const login = (userData, jwt) => {
    setUser(userData); setToken(jwt);
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", jwt);
  };
  const logout = () => {
    setUser(null); setToken(null);
    localStorage.removeItem("user"); localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isAuth: !!token }}>
      {children}
    </AuthContext.Provider>
  );
}

// ─── ESTILOS ───────────────────────────────────────────────────────────────
const css = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
    background: #f5f5f7;
    min-height: 100vh;
    color: #111;
  }

  /* AUTH */
  .auth-page {
    min-height: 100vh;
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    padding: 24px; background: #f5f5f7;
  }
  .auth-logo { margin-bottom: 28px; text-align: center; }
  .auth-logo-mark {
    width: 48px; height: 48px; background: #111;
    border-radius: 14px; display: inline-flex;
    align-items: center; justify-content: center; margin-bottom: 12px;
  }
  .auth-logo-mark svg { width: 24px; height: 24px; stroke: #fff; fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
  .auth-logo h1 { font-size: 18px; font-weight: 700; letter-spacing: -0.02em; color: #111; }
  .auth-card {
    background: #fff; border-radius: 16px; padding: 36px 40px;
    width: 100%; max-width: 400px;
    border: 1px solid #e8e8e8; box-shadow: 0 4px 24px rgba(0,0,0,0.06);
  }
  .auth-card-title { font-size: 20px; font-weight: 700; color: #111; margin-bottom: 4px; letter-spacing: -0.02em; }
  .auth-card-sub { font-size: 14px; color: #888; margin-bottom: 28px; }

  /* FIELDS */
  .field { margin-bottom: 16px; }
  .field label { display: block; font-size: 13px; font-weight: 600; color: #444; margin-bottom: 6px; }
  .field input {
    width: 100%; padding: 11px 14px;
    border: 1.5px solid #e0e0e0; border-radius: 10px;
    font-size: 14px; font-family: inherit; color: #111;
    background: #fafafa; outline: none;
    transition: border-color 0.15s, box-shadow 0.15s;
  }
  .field input:focus { border-color: #111; background: #fff; box-shadow: 0 0 0 3px rgba(0,0,0,0.06); }
  .field input.err { border-color: #e53e3e; }
  .field-err { font-size: 12px; color: #e53e3e; margin-top: 4px; }

  .btn {
    width: 100%; padding: 12px; background: #111; color: #fff;
    border: none; border-radius: 10px; font-size: 14px; font-weight: 600;
    font-family: inherit; cursor: pointer; margin-top: 4px;
    transition: background 0.15s, transform 0.1s;
  }
  .btn:hover { background: #333; }
  .btn:active { transform: scale(0.98); }
  .btn:disabled { background: #aaa; cursor: not-allowed; }

  .auth-switch { margin-top: 20px; text-align: center; font-size: 13px; color: #888; }
  .auth-switch button {
    background: none; border: none; color: #111; font-weight: 600;
    cursor: pointer; font-family: inherit; font-size: 13px;
    text-decoration: underline; text-underline-offset: 2px;
  }

  .alert { padding: 11px 14px; border-radius: 9px; font-size: 13px; margin-bottom: 18px; font-weight: 500; border: 1.5px solid; }
  .alert-error { background: #fff5f5; color: #c53030; border-color: #fed7d7; }
  .alert-success { background: #f0fff4; color: #276749; border-color: #c6f6d5; }

  /* DASHBOARD LAYOUT */
  .dash { min-height: 100vh; background: #f5f5f7; display: flex; flex-direction: column; }
  .dash-nav {
    background: #fff; border-bottom: 1px solid #ebebeb;
    padding: 0 32px; height: 56px;
    display: flex; align-items: center; justify-content: space-between;
    position: sticky; top: 0; z-index: 10;
  }
  .dash-nav-brand { font-size: 15px; font-weight: 700; letter-spacing: -0.02em; color: #111; }
  .dash-nav-right { display: flex; align-items: center; gap: 14px; }
  .dash-avatar {
    width: 32px; height: 32px; background: #111; border-radius: 50%;
    color: #fff; font-size: 13px; font-weight: 700;
    display: flex; align-items: center; justify-content: center;
  }
  .dash-username { font-size: 13px; font-weight: 600; color: #444; }
  .btn-logout {
    padding: 7px 14px; border: 1.5px solid #e0e0e0; border-radius: 8px;
    background: #fff; font-size: 13px; font-weight: 600; color: #555;
    cursor: pointer; font-family: inherit; transition: all 0.15s;
  }
  .btn-logout:hover { border-color: #111; color: #111; }

  /* TABLA */
  .dash-body { max-width: 1000px; margin: 0 auto; padding: 36px 24px; width: 100%; }
  .dash-header {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 24px; flex-wrap: wrap; gap: 12px;
  }
  .dash-header-left h2 { font-size: 22px; font-weight: 700; letter-spacing: -0.02em; color: #111; }
  .dash-header-left p { font-size: 14px; color: #888; margin-top: 2px; }

  .btn-add {
    display: flex; align-items: center; gap: 8px;
    padding: 10px 18px; background: #111; color: #fff;
    border: none; border-radius: 10px; font-size: 14px; font-weight: 600;
    font-family: inherit; cursor: pointer; transition: background 0.15s;
    white-space: nowrap;
  }
  .btn-add:hover { background: #333; }

  .table-wrap {
    background: #fff; border: 1px solid #ebebeb;
    border-radius: 14px; overflow: hidden;
  }

  .search-bar {
    padding: 14px 20px;
    border-bottom: 1px solid #f0f0f0;
  }
  .search-bar input {
    width: 100%; max-width: 280px;
    padding: 9px 14px;
    border: 1.5px solid #e0e0e0; border-radius: 9px;
    font-size: 14px; font-family: inherit; outline: none;
    background: #fafafa; color: #111;
    transition: border-color 0.15s;
  }
  .search-bar input:focus { border-color: #111; background: #fff; }

  table { width: 100%; border-collapse: collapse; }
  thead { background: #fafafa; }
  thead th {
    padding: 12px 20px; text-align: left;
    font-size: 11px; font-weight: 700; text-transform: uppercase;
    letter-spacing: 0.07em; color: #888;
    border-bottom: 1px solid #ebebeb;
  }
  tbody tr { border-bottom: 1px solid #f5f5f5; transition: background 0.1s; }
  tbody tr:last-child { border-bottom: none; }
  tbody tr:hover { background: #fafafa; }
  tbody td { padding: 14px 20px; font-size: 14px; color: #222; vertical-align: middle; }

  .td-avatar {
    width: 34px; height: 34px; border-radius: 50%;
    background: #111; color: #fff; font-size: 13px; font-weight: 700;
    display: flex; align-items: center; justify-content: center;
  }
  .td-name { display: flex; align-items: center; gap: 12px; }
  .td-name-text { font-weight: 600; color: #111; }

  .badge {
    display: inline-flex; align-items: center;
    padding: 3px 10px; border-radius: 20px; font-size: 12px; font-weight: 600;
  }
  .badge-active { background: #f0fff4; color: #276749; }
  .badge-inactive { background: #fff5f5; color: #c53030; }

  .actions { display: flex; gap: 8px; }
  .btn-edit {
    padding: 6px 14px; border: 1.5px solid #e0e0e0; border-radius: 7px;
    background: #fff; font-size: 13px; font-weight: 600; color: #444;
    cursor: pointer; font-family: inherit; transition: all 0.15s;
  }
  .btn-edit:hover { border-color: #111; color: #111; }
  .btn-del {
    padding: 6px 14px; border: 1.5px solid #fed7d7; border-radius: 7px;
    background: #fff5f5; font-size: 13px; font-weight: 600; color: #c53030;
    cursor: pointer; font-family: inherit; transition: all 0.15s;
  }
  .btn-del:hover { background: #e53e3e; color: #fff; border-color: #e53e3e; }

  .table-empty { padding: 48px 20px; text-align: center; color: #aaa; font-size: 14px; }

  /* MODAL */
  .modal-overlay {
    position: fixed; inset: 0;
    background: rgba(0,0,0,0.35);
    display: flex; align-items: center; justify-content: center;
    z-index: 100; padding: 24px;
    animation: fadeIn 0.15s ease;
  }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  .modal {
    background: #fff; border-radius: 16px; padding: 32px;
    width: 100%; max-width: 420px;
    box-shadow: 0 20px 60px rgba(0,0,0,0.15);
    animation: slideUp 0.2s ease;
  }
  @keyframes slideUp { from { transform: translateY(12px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
  .modal-title { font-size: 18px; font-weight: 700; color: #111; margin-bottom: 20px; letter-spacing: -0.02em; }
  .modal-actions { display: flex; gap: 10px; margin-top: 24px; }
  .btn-cancel {
    flex: 1; padding: 11px; border: 1.5px solid #e0e0e0; border-radius: 10px;
    background: #fff; font-size: 14px; font-weight: 600; color: #555;
    cursor: pointer; font-family: inherit; transition: all 0.15s;
  }
  .btn-cancel:hover { border-color: #111; color: #111; }
  .btn-save {
    flex: 1; padding: 11px; background: #111; color: #fff;
    border: none; border-radius: 10px; font-size: 14px; font-weight: 600;
    font-family: inherit; cursor: pointer; transition: background 0.15s;
  }
  .btn-save:hover { background: #333; }
  .btn-save:disabled { background: #aaa; cursor: not-allowed; }

  /* CONFIRM */
  .confirm-text { font-size: 14px; color: #555; margin-bottom: 8px; line-height: 1.5; }
  .confirm-name { font-weight: 700; color: #111; }
  .btn-confirm-del {
    flex: 1; padding: 11px; background: #e53e3e; color: #fff;
    border: none; border-radius: 10px; font-size: 14px; font-weight: 600;
    font-family: inherit; cursor: pointer; transition: background 0.15s;
  }
  .btn-confirm-del:hover { background: #c53030; }

  @media (max-width: 600px) {
    .auth-card { padding: 28px 20px; }
    .dash-nav { padding: 0 16px; }
    .dash-body { padding: 24px 16px; }
    thead th:nth-child(3), tbody td:nth-child(3) { display: none; }
  }
`;

// ─── VALIDACIONES ──────────────────────────────────────────────────────────
const validateLogin = ({ email, password }) => {
  const e = {};
  if (!email) e.email = "Campo obligatorio";
  else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Email inválido";
  if (!password) e.password = "Campo obligatorio";
  return e;
};

const validateUser = ({ nombre, email }) => {
  const e = {};
  if (!nombre || !nombre.trim()) e.nombre = "Campo obligatorio";
  if (!email) e.email = "Campo obligatorio";
  else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Email inválido";
  return e;
};

// ─── LOGIN ─────────────────────────────────────────────────────────────────
function Login({ onSwitch }) {
  const { login } = useAuth();
  const [f, setF] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [apiErr, setApiErr] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => { setF(p => ({ ...p, [k]: e.target.value })); setErrors(p => ({ ...p, [k]: "" })); setApiErr(""); };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validateLogin(f);
    if (Object.keys(errs).length) return setErrors(errs);
    setLoading(true);
    try {
      /* CONECTAR BACKEND:
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: f.email, password: f.password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al iniciar sesión");
      login(data.user, data.token);
      */
      await new Promise(r => setTimeout(r, 700));
      if (f.email === "test@test.cl" && f.password === "123456") {
        login({ nombre: "Admin", email: f.email }, "jwt-simulado");
      } else {
        throw new Error("Credenciales incorrectas. Prueba: test@test.cl / 123456");
      }
    } catch (err) { setApiErr(err.message); }
    finally { setLoading(false); }
  };

  return (
    <>
      <p className="auth-card-title">Iniciar sesión</p>
      <p className="auth-card-sub">Ingresa tus datos para continuar</p>
      {apiErr && <div className="alert alert-error">{apiErr}</div>}
      <form onSubmit={submit}>
        <div className="field">
          <label>Correo electrónico</label>
          <input type="email" placeholder="correo@ejemplo.com" value={f.email} onChange={set("email")} className={errors.email ? "err" : ""} />
          {errors.email && <p className="field-err">{errors.email}</p>}
        </div>
        <div className="field">
          <label>Contraseña</label>
          <input type="password" placeholder="••••••••" value={f.password} onChange={set("password")} className={errors.password ? "err" : ""} />
          {errors.password && <p className="field-err">{errors.password}</p>}
        </div>
        <button className="btn" disabled={loading}>{loading ? "Ingresando..." : "Ingresar"}</button>
      </form>
      <div className="auth-switch">
        ¿No tienes cuenta? <button onClick={onSwitch}>Regístrate aquí</button>
      </div>
    </>
  );
}

function Register({ onSwitch }) {
  const [f, setF] = useState({ nombre: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [apiErr, setApiErr] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => { setF(p => ({ ...p, [k]: e.target.value })); setErrors(p => ({ ...p, [k]: "" })); setApiErr(""); };

  const validateReg = ({ nombre, email, password, confirm }) => {
    const e = {};
    if (!nombre) e.nombre = "Campo obligatorio";
    if (!email) e.email = "Campo obligatorio";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Email inválido";
    if (!password) e.password = "Campo obligatorio";
    else if (password.length < 6) e.password = "Mínimo 6 caracteres";
    if (password !== confirm) e.confirm = "Las contraseñas no coinciden";
    return e;
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validateReg(f);
    if (Object.keys(errs).length) return setErrors(errs);
    setLoading(true);
    try {
      /* CONECTAR BACKEND:
      const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre: f.nombre, email: f.email, password: f.password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al registrarse");
      */
      await new Promise(r => setTimeout(r, 700));
      setSuccess(true);
      setTimeout(onSwitch, 1500);
    } catch (err) { setApiErr(err.message); }
    finally { setLoading(false); }
  };

  if (success) return (
    <div className="alert alert-success" style={{ textAlign: "center", padding: "24px 14px" }}>
      ✓ Cuenta creada. Redirigiendo al login...
    </div>
  );

  return (
    <>
      <p className="auth-card-title">Crear cuenta</p>
      <p className="auth-card-sub">Completa los datos para registrarte</p>
      {apiErr && <div className="alert alert-error">{apiErr}</div>}
      <form onSubmit={submit}>
        <div className="field">
          <label>Nombre completo</label>
          <input type="text" placeholder="Tu nombre" value={f.nombre} onChange={set("nombre")} className={errors.nombre ? "err" : ""} />
          {errors.nombre && <p className="field-err">{errors.nombre}</p>}
        </div>
        <div className="field">
          <label>Correo electrónico</label>
          <input type="email" placeholder="correo@ejemplo.com" value={f.email} onChange={set("email")} className={errors.email ? "err" : ""} />
          {errors.email && <p className="field-err">{errors.email}</p>}
        </div>
        <div className="field">
          <label>Contraseña</label>
          <input type="password" placeholder="Mínimo 6 caracteres" value={f.password} onChange={set("password")} className={errors.password ? "err" : ""} />
          {errors.password && <p className="field-err">{errors.password}</p>}
        </div>
        <div className="field">
          <label>Confirmar contraseña</label>
          <input type="password" placeholder="Repite tu contraseña" value={f.confirm} onChange={set("confirm")} className={errors.confirm ? "err" : ""} />
          {errors.confirm && <p className="field-err">{errors.confirm}</p>}
        </div>
        <button className="btn" disabled={loading}>{loading ? "Creando..." : "Crear cuenta"}</button>
      </form>
      <div className="auth-switch">
        ¿Ya tienes cuenta? <button onClick={onSwitch}>Inicia sesión</button>
      </div>
    </>
  );
}

// ─── MODAL USUARIO ─────────────────────────────────────────────────────────
function UserModal({ user, onClose, onSave }) {
  const [f, setF] = useState({
    nombre: user?.nombre || "",
    email: user?.email || "",
    rol: user?.rol || "Usuario",
    activo: user?.activo ?? true,
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => {
    const val = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setF(p => ({ ...p, [k]: val }));
    setErrors(p => ({ ...p, [k]: "" }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validateUser(f);
    if (Object.keys(errs).length) return setErrors(errs);
    setLoading(true);
    try {
      /* CONECTAR BACKEND:
      const method = user ? "PUT" : "POST";
      const url = user ? `${API_URL}/usuarios/${user.id}` : `${API_URL}/usuarios`;
      const res = await fetch(url, {
        method, headers: { "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token")}` },
        body: JSON.stringify(f)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      onSave(data);
      */
      await new Promise(r => setTimeout(r, 500));
      onSave({ ...f, id: user?.id || Date.now() });
    } finally { setLoading(false); }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <p className="modal-title">{user ? "Editar usuario" : "Agregar usuario"}</p>
        <form onSubmit={submit}>
          <div className="field">
            <label>Nombre completo</label>
            <input type="text" placeholder="Nombre" value={f.nombre} onChange={set("nombre")} className={errors.nombre ? "err" : ""} />
            {errors.nombre && <p className="field-err">{errors.nombre}</p>}
          </div>
          <div className="field">
            <label>Correo electrónico</label>
            <input type="email" placeholder="correo@ejemplo.com" value={f.email} onChange={set("email")} className={errors.email ? "err" : ""} />
            {errors.email && <p className="field-err">{errors.email}</p>}
          </div>
          <div className="field">
            <label>Rol</label>
            <input type="text" placeholder="Usuario, Admin, Editor..." value={f.rol} onChange={set("rol")} />
          </div>
          <div className="field" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <input type="checkbox" id="activo" checked={f.activo} onChange={set("activo")} style={{ width: "auto", accentColor: "#111" }} />
            <label htmlFor="activo" style={{ marginBottom: 0, cursor: "pointer" }}>Usuario activo</label>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancelar</button>
            <button type="submit" className="btn-save" disabled={loading}>{loading ? "Guardando..." : "Guardar"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── MODAL CONFIRMAR ELIMINAR ──────────────────────────────────────────────
function ConfirmModal({ user, onClose, onConfirm }) {
  const [loading, setLoading] = useState(false);

  const handle = async () => {
    setLoading(true);
    try {
      await new Promise(r => setTimeout(r, 400));
      onConfirm(user.id);
    } finally { setLoading(false); }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <p className="modal-title">Eliminar usuario</p>
        <p className="confirm-text">
          ¿Estás seguro de que quieres eliminar a{" "}
          <span className="confirm-name">{user.nombre}</span>?
          Esta acción no se puede deshacer.
        </p>
        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>Cancelar</button>
          <button className="btn-confirm-del" onClick={handle} disabled={loading}>
            {loading ? "Eliminando..." : "Sí, eliminar"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── DATOS INICIALES ───────────────────────────────────────────────────────
const USUARIOS_INICIALES = [
  { id: 1, nombre: "Ana García",  email: "ana@ejemplo.com",    rol: "Admin",   activo: true },
  { id: 2, nombre: "Luis Pérez",  email: "luis@ejemplo.com",   rol: "Editor",  activo: true },
  { id: 3, nombre: "Sofía Mora",  email: "sofia@ejemplo.com",  rol: "Usuario", activo: false },
  { id: 4, nombre: "Carlos Ruiz", email: "carlos@ejemplo.com", rol: "Usuario", activo: true },
];

function Dashboard() {
  const { user, logout } = useAuth();
  const [usuarios, setUsuarios] = useState(USUARIOS_INICIALES);
  const [busqueda, setBusqueda] = useState("");
  const [modalEditar, setModalEditar] = useState(null);
  const [modalEliminar, setModalEliminar] = useState(null);

  const filtrados = usuarios.filter(u =>
    u.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    u.email.toLowerCase().includes(busqueda.toLowerCase()) ||
    u.rol.toLowerCase().includes(busqueda.toLowerCase())
  );

  const handleGuardar = (data) => {
    if (modalEditar === "nuevo") {
      setUsuarios(p => [...p, { ...data, id: Date.now() }]);
    } else {
      setUsuarios(p => p.map(u => u.id === data.id ? data : u));
    }
    setModalEditar(null);
  };

  const handleEliminar = (id) => {
    setUsuarios(p => p.filter(u => u.id !== id));
    setModalEliminar(null);
  };

  const inicial = user?.nombre?.charAt(0).toUpperCase() || "A";

  return (
    <div className="dash">
      <nav className="dash-nav">
        <span className="dash-nav-brand">Sistema de Usuarios</span>
        <div className="dash-nav-right">
          <div className="dash-avatar">{inicial}</div>
          <span className="dash-username">{user?.nombre}</span>
          <button className="btn-logout" onClick={logout}>Salir</button>
        </div>
      </nav>

      <div className="dash-body">
        <div className="dash-header">
          <div className="dash-header-left">
            <h2>Usuarios</h2>
            <p>{usuarios.length} usuario{usuarios.length !== 1 ? "s" : ""} registrado{usuarios.length !== 1 ? "s" : ""}</p>
          </div>
          <button className="btn-add" onClick={() => setModalEditar("nuevo")}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Agregar usuario
          </button>
        </div>

        <div className="table-wrap">
          <div className="search-bar">
            <input type="text" placeholder="Buscar por nombre, email o rol..."
              value={busqueda} onChange={e => setBusqueda(e.target.value)} />
          </div>
          <table>
            <thead>
              <tr>
                <th>Nombre</th><th>Correo</th><th>Rol</th><th>Estado</th><th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtrados.length === 0 ? (
                <tr><td colSpan="5" className="table-empty">No se encontraron usuarios</td></tr>
              ) : filtrados.map(u => (
                <tr key={u.id}>
                  <td>
                    <div className="td-name">
                      <div className="td-avatar">{u.nombre.charAt(0).toUpperCase()}</div>
                      <span className="td-name-text">{u.nombre}</span>
                    </div>
                  </td>
                  <td style={{ color: "#555" }}>{u.email}</td>
                  <td style={{ color: "#555" }}>{u.rol}</td>
                  <td>
                    <span className={`badge ${u.activo ? "badge-active" : "badge-inactive"}`}>
                      {u.activo ? "Activo" : "Inactivo"}
                    </span>
                  </td>
                  <td>
                    <div className="actions">
                      <button className="btn-edit" onClick={() => setModalEditar(u)}>Editar</button>
                      <button className="btn-del" onClick={() => setModalEliminar(u)}>Eliminar</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalEditar && (
        <UserModal user={modalEditar === "nuevo" ? null : modalEditar}
          onClose={() => setModalEditar(null)} onSave={handleGuardar} />
      )}
      {modalEliminar && (
        <ConfirmModal user={modalEliminar}
          onClose={() => setModalEliminar(null)} onConfirm={handleEliminar} />
      )}
    </div>
  );
}

// ─── AUTH SCREEN ───────────────────────────────────────────────────────────
function AuthScreen() {
  const [view, setView] = useState("login");
  return (
    <div className="auth-page">
      <div className="auth-logo">
        <div className="auth-logo-mark">
          <svg viewBox="0 0 24 24">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
        </div>
        <h1>Sistema de Usuarios</h1>
      </div>
      <div className="auth-card">
        {view === "login"
          ? <Login onSwitch={() => setView("register")} />
          : <Register onSwitch={() => setView("login")} />
        }
      </div>
    </div>
  );
}

// ─── APP ───────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <AuthProvider>
      <style>{css}</style>
      <Router />
    </AuthProvider>
  );
}

function Router() {
  const { isAuth } = useAuth();
  return isAuth ? <Dashboard /> : <AuthScreen />;
}