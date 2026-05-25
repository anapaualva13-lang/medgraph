document.addEventListener('DOMContentLoaded', function() {
    const USER_KEY = 'medgraphUserName';
    const nav = document.querySelector('.nav');
    const navList = document.querySelector('.nav-list');
    const betaNameInput = document.getElementById('nombre');

    if (!nav || !navList) return;

    const userBox = document.createElement('div');
    userBox.className = 'nav-user-box';
    userBox.innerHTML = `
        <label for="nav-user-name">Usuario</label>
        <input id="nav-user-name" type="text" placeholder="Tu nombre" autocomplete="name">
    `;

    nav.appendChild(userBox);

    const navInput = document.getElementById('nav-user-name');
    const savedName = localStorage.getItem(USER_KEY) || '';

    if (savedName) {
        navInput.value = savedName;
        if (betaNameInput && !betaNameInput.value.trim()) {
            betaNameInput.value = savedName;
        }
    }

    injectUserBarStyles();

    navInput.addEventListener('input', function() {
        const cleanName = cleanUserName(this.value);
        if (cleanName.length < 3) return;

        localStorage.setItem(USER_KEY, cleanName);

        if (betaNameInput) {
            betaNameInput.value = cleanName;
            betaNameInput.dispatchEvent(new Event('input', { bubbles: true }));
        }
    });

    navInput.addEventListener('blur', function() {
        const cleanName = cleanUserName(this.value);
        this.value = cleanName;
    });

    function cleanUserName(value) {
        return String(value || '')
            .replace(/^(soy|me llamo|mi nombre es)\s+/i, '')
            .replace(/[^a-záéíóúñÁÉÍÓÚÑ\s]/g, '')
            .trim()
            .split(/\s+/)
            .slice(0, 3)
            .join(' ');
    }

    function injectUserBarStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .nav {
                display: flex;
                align-items: center;
                gap: 1.25rem;
            }

            .nav-user-box {
                display: flex;
                align-items: center;
                gap: 0.45rem;
                padding: 0.45rem 0.65rem;
                border: 1px solid #D8E2F0;
                border-radius: 999px;
                background: #F8FAFC;
                color: #1A3A5C;
                box-shadow: 0 0.25rem 0.75rem rgba(26,58,92,0.07);
                white-space: nowrap;
            }

            .nav-user-icon {
                font-size: 0.95rem;
                line-height: 1;
            }

            .nav-user-box label {
                font-size: 0.78rem;
                font-weight: 700;
                color: #1A3A5C;
            }

            .nav-user-box input {
                width: 6.8rem;
                border: none;
                outline: none;
                background: transparent;
                color: #1A3A5C;
                font-family: inherit;
                font-size: 0.9rem;
                font-weight: 600;
            }

            .nav-user-box input::placeholder {
                color: #94A3B8;
                font-weight: 500;
            }

            .nav-user-box:focus-within {
                border-color: #2563EB;
                box-shadow: 0 0 0 0.18rem rgba(37,99,235,0.14);
                background: #FFFFFF;
            }

            @media screen and (max-width: 48rem) {
                .nav {
                    width: 100%;
                    flex-direction: column;
                    gap: 0.8rem;
                }

                .nav-user-box {
                    width: min(100%, 18rem);
                    justify-content: center;
                }
            }
        `;
        document.head.appendChild(style);
    }
});
