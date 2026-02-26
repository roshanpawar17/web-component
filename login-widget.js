(function () {
    'use strict';

    // ─── Inline Template: CSS + HTML (from login.html, adapted for Shadow DOM) ──

    function buildTemplate(primaryColor, buttonText) {
        return /* html */`
      <style>
        /* ── Reset & Base ── */
        *, *::before, *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        :host {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
          padding: 1rem;
        }

        /* ── Card ── */
        .card {
          width: 100%;
          max-width: 420px;
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 20px;
          padding: 2.5rem 2rem;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.4);
          animation: fadeUp 0.5s ease;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ── Header ── */
        .card-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .card-header h1 {
          font-size: 1.6rem;
          font-weight: 700;
          color: #ffffff;
          letter-spacing: -0.02em;
        }

        .card-header p {
          margin-top: 0.35rem;
          font-size: 0.875rem;
          color: rgba(255, 255, 255, 0.5);
        }

        /* ── Form Groups ── */
        .form-group {
          margin-bottom: 1.25rem;
        }

        label {
          display: block;
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.6);
          margin-bottom: 0.4rem;
        }

        /* ── Input Wrapper ── */
        .input-wrapper {
          position: relative;
        }

        input[type="email"],
        input[type="password"],
        input[type="text"] {
          width: 100%;
          padding: 0.75rem 1rem;
          background: rgba(255, 255, 255, 0.07);
          border: 1.5px solid rgba(255, 255, 255, 0.12);
          border-radius: 10px;
          color: #ffffff;
          font-size: 0.95rem;
          outline: none;
          transition: border-color 0.25s, background 0.25s, box-shadow 0.25s;
        }

        /* Extra padding-right so text doesn't run under the toggle icon */
        .input-wrapper input {
          padding-right: 2.8rem;
        }

        input::placeholder {
          color: rgba(255, 255, 255, 0.25);
        }

        input:focus {
          border-color: ${primaryColor};
          background: rgba(108, 99, 255, 0.08);
          box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.2);
        }

        /* Invalid state */
        input.invalid {
          border-color: #ff5e7d;
          box-shadow: 0 0 0 3px rgba(255, 94, 125, 0.18);
        }

        /* ── Toggle Password Button ── */
        .toggle-password {
          position: absolute;
          right: 0.75rem;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          color: rgba(255, 255, 255, 0.4);
          font-size: 1.05rem;
          padding: 0;
          line-height: 1;
          transition: color 0.2s;
          display: flex;
          align-items: center;
        }

        .toggle-password:hover {
          color: rgba(255, 255, 255, 0.85);
        }

        /* ── Error Messages ── */
        .error-msg {
          display: none;
          margin-top: 0.35rem;
          font-size: 0.78rem;
          color: #ff5e7d;
          font-weight: 500;
        }

        .error-msg.visible {
          display: block;
        }

        /* ── Submit Button ── */
        .btn-login {
          width: 100%;
          padding: 0.85rem;
          margin-top: 0.5rem;
          background: linear-gradient(135deg, ${primaryColor}, #3ecfff);
          border: none;
          border-radius: 10px;
          color: #ffffff;
          font-size: 1rem;
          font-weight: 700;
          letter-spacing: 0.03em;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.15s, box-shadow 0.2s;
          box-shadow: 0 4px 20px rgba(108, 99, 255, 0.4);
        }

        .btn-login:hover {
          opacity: 0.92;
          box-shadow: 0 6px 28px rgba(108, 99, 255, 0.55);
        }

        .btn-login:active {
          transform: scale(0.98);
        }

        .btn-login:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }

        /* ── Success Message ── */
        .success-msg {
          display: none;
          margin-top: 1.2rem;
          padding: 0.85rem 1rem;
          background: rgba(62, 207, 122, 0.12);
          border: 1px solid rgba(62, 207, 122, 0.35);
          border-radius: 10px;
          color: #3ecf7a;
          font-size: 0.88rem;
          font-weight: 600;
          text-align: center;
          animation: fadeUp 0.35s ease;
        }

        .success-msg.visible {
          display: block;
        }

        /* ── Footer Link ── */
        .card-footer {
          margin-top: 1.5rem;
          text-align: center;
          font-size: 0.82rem;
          color: rgba(255, 255, 255, 0.4);
        }

        .card-footer a {
          color: ${primaryColor};
          text-decoration: none;
          font-weight: 600;
        }

        .card-footer a:hover {
          text-decoration: underline;
        }

        /* ── Responsive tweaks ── */
        @media (max-width: 480px) {
          .card {
            padding: 2rem 1.25rem;
            border-radius: 16px;
          }

          .card-header h1 {
            font-size: 1.4rem;
          }
        }
      </style>

      <!-- Login Card -->
      <div class="card" role="main">

        <!-- Header -->
        <div class="card-header">
          <h1>Login</h1>
          <p>to continue</p>
        </div>

        <!-- Form -->
        <form id="loginForm" novalidate>

          <!-- Email Field -->
          <div class="form-group">
            <label for="email">Email</label>
            <input type="email" id="email" name="email"
                   placeholder="you@example.com"
                   autocomplete="email"
                   aria-describedby="emailError" />
            <span class="error-msg" id="emailError" role="alert">
              Please enter a valid email address.
            </span>
          </div>

          <!-- Password Field -->
          <div class="form-group">
            <label for="password">Password</label>
            <div class="input-wrapper">
              <input type="password" id="password" name="password"
                     placeholder="Min. 6 characters"
                     autocomplete="current-password"
                     aria-describedby="passwordError" />
              <!-- Show / Hide toggle -->
              <button type="button" class="toggle-password" id="togglePassword"
                      aria-label="Toggle password visibility">
                <!-- Eye icon (password hidden) -->
                <svg id="eyeIcon" xmlns="http://www.w3.org/2000/svg"
                     width="18" height="18" fill="none"
                     viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943
                           9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                <!-- Eye-off icon (password visible) -->
                <svg id="eyeOffIcon" xmlns="http://www.w3.org/2000/svg"
                     width="18" height="18" fill="none"
                     viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"
                     style="display:none;">
                  <path stroke-linecap="round" stroke-linejoin="round"
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.477 0-8.268-2.943-9.542-7
                           a9.958 9.958 0 012.223-3.592M6.53 6.533A9.956 9.956 0 0112 5c4.477 0
                           8.268 2.943 9.542 7a9.97 9.97 0 01-4.343 5.229M3 3l18 18" />
                </svg>
              </button>
            </div>
            <span class="error-msg" id="passwordError" role="alert">
              Password must be at least 6 characters.
            </span>
          </div>

          <!-- Submit -->
          <button type="submit" class="btn-login" id="loginBtn">${buttonText}</button>

          <!-- Success Feedback -->
          <div class="success-msg" id="successMsg" role="status" aria-live="polite">
            ✅ Login successful!
          </div>

        </form>

        <!-- Footer -->
        <div class="card-footer">
          Don't have an account? <a href="#">Sign up</a>
        </div>

      </div><!-- /.card -->
    `;
    }

    // ─── Web Component ────────────────────────────────────────────────────────────

    class LoginWidget extends HTMLElement {

        static get observedAttributes() {
            return ['primary-color', 'button-text'];
        }

        constructor() {
            super();
            this._shadow = this.attachShadow({ mode: 'closed' });
            this._primaryColor = '#6c63ff';
            this._buttonText = 'Sign In';
        }

        // ── Lifecycle ──────────────────────────────────────────────────────────────

        connectedCallback() {
            this._primaryColor = this.getAttribute('primary-color') || '#6c63ff';
            this._buttonText = this.getAttribute('button-text') || 'Sign In';
            this._render();
            this._attachEvents();
        }

        attributeChangedCallback(name, oldVal, newVal) {
            if (oldVal === newVal) return;
            if (name === 'primary-color') this._primaryColor = newVal || '#6c63ff';
            if (name === 'button-text') this._buttonText = newVal || 'Sign In';
            if (this._shadow.childElementCount) {
                this._render();
                this._attachEvents();
            }
        }

        // ── Render ─────────────────────────────────────────────────────────────────

        _render() {
            this._shadow.innerHTML = buildTemplate(this._primaryColor, this._buttonText);
        }

        // ── Events (JS from login.html – adapted for Shadow DOM) ───────────────────

        _attachEvents() {
            const root = this._shadow;   // All queries run against shadow root

            const form = root.getElementById('loginForm');
            const emailInput = root.getElementById('email');
            const passwordInput = root.getElementById('password');
            const emailError = root.getElementById('emailError');
            const passwordError = root.getElementById('passwordError');
            const successMsg = root.getElementById('successMsg');
            const toggleBtn = root.getElementById('togglePassword');
            const eyeIcon = root.getElementById('eyeIcon');
            const eyeOffIcon = root.getElementById('eyeOffIcon');
            const loginBtn = root.getElementById('loginBtn');

            // ── Helpers ──────────────────────────────────────────────────────────────

            function showError(input, errorEl) {
                input.classList.add('invalid');
                errorEl.classList.add('visible');
            }

            function clearError(input, errorEl) {
                input.classList.remove('invalid');
                errorEl.classList.remove('visible');
            }

            function isValidEmail(value) {
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
            }

            // ── Live validation – clear errors as user types ──────────────────────────

            emailInput.addEventListener('input', () => {
                if (isValidEmail(emailInput.value)) clearError(emailInput, emailError);
            });

            passwordInput.addEventListener('input', () => {
                if (passwordInput.value.length >= 6) clearError(passwordInput, passwordError);
            });

            // ── Show / Hide password toggle ───────────────────────────────────────────

            toggleBtn.addEventListener('click', () => {
                const isHidden = passwordInput.type === 'password';
                passwordInput.type = isHidden ? 'text' : 'password';
                eyeIcon.style.display = isHidden ? 'none' : 'block';
                eyeOffIcon.style.display = isHidden ? 'block' : 'none';
                toggleBtn.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
            });

            // ── Form Submission ───────────────────────────────────────────────────────

            form.addEventListener('submit', (event) => {
                event.preventDefault();

                successMsg.classList.remove('visible');

                const emailVal = emailInput.value.trim();
                const passwordVal = passwordInput.value;
                let isValid = true;

                // Validate email
                if (!isValidEmail(emailVal)) {
                    showError(emailInput, emailError);
                    isValid = false;
                } else {
                    clearError(emailInput, emailError);
                }

                // Validate password
                if (passwordVal.length < 6) {
                    showError(passwordInput, passwordError);
                    isValid = false;
                } else {
                    clearError(passwordInput, passwordError);
                }

                if (!isValid) return;

                // Success UI
                successMsg.classList.add('visible');
                loginBtn.disabled = true;
                loginBtn.textContent = 'Signing in…';

                // Log credentials
                console.log('✅ Login attempt:', { email: emailVal, password: passwordVal });

                // Dispatch event for Angular / React / plain-HTML host to consume
                this.dispatchEvent(new CustomEvent('login-success', {
                    bubbles: true,
                    composed: true,
                    detail: { email: emailVal, password: passwordVal }
                }));
            });
        }
    }

    // ── Define custom element (guard prevents duplicate registration) ─────────────
    if (!customElements.get('login-widget')) {
        customElements.define('login-widget', LoginWidget);
    }

})();


// ---------------------------------------------------------------

// use in angular or react or plain html

// <script src="assets/login-widget.js"></script>
// <login-widget primary-color="#0038ea" button-text="Login"></login-widget>