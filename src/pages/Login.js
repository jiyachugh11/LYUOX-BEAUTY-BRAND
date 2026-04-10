function Login() {
  return (
    <div className="auth-box">
      <h2>Login</h2>

      <input placeholder="Email" />
      <input type="password" placeholder="Password" />

      <button>Login</button>

      <p>Don't have an account? Signup</p>
    </div>
  );
}

export default Login;
