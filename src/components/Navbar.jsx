const Navbar = () => {
  const total = 25000;   // 👈 valor fijo por ahora
  const token = false;   // 👈 simula si está logueado o no

  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <div className="d-flex gap-2">
        <p>Pizerría Mamma Mía!</p>
        <button className="btn btn-outline-light">🍕 Home</button>

        {token ? (
          <>
            <button className="btn btn-outline-light">🔓 Profile</button>
            <button className="btn btn-outline-light">🔒 Logout</button>
          </>
        ) : (
          <>
            <button className="btn btn-outline-light">🔐 Login</button>
            <button className="btn btn-outline-light">🔐 Register</button>
          </>
        )}
      </div>

      <button className="btn btn-outline-light ms-auto">
        🛒 Total: ${total.toLocaleString("es-CL")}
      </button>
    </nav>
  );
};

export default Navbar;