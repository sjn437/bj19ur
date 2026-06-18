/**
 * Main Script — ePortfolio Sanjana Chaudhary (CET-138)
 * Includes: UI Logic, Animations, Dark Mode, Keyboard Shortcuts,
 *           and Section Demos (Full Stack Flow, Form, Quiz, CSS Theme, To-Do, Confetti)
 */

(function () {
    'use strict';

    /* =========================================================
       UTILITIES  (must be declared BEFORE init() runs)
       ========================================================= */
    const $  = (sel, ctx = document) => ctx.querySelector(sel);
    const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

    /**
     * Throttled callback using requestAnimationFrame — smoother than setTimeout debounce
     * for scroll events.
     */
    const rafThrottle = (fn) => {
        let scheduled = false;
        return function (...args) {
            if (scheduled) return;
            scheduled = true;
            requestAnimationFrame(() => {
                fn.apply(this, args);
                scheduled = false;
            });
        };
    };

    /**
     * XSS prevention: escape user input safely.
     */
    const escapeHtml = (str) => {
        const div = document.createElement('div');
        div.appendChild(document.createTextNode(String(str)));
        return div.innerHTML;
    };

    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    /* =========================================================
       SYNTAX HIGHLIGHTING
       ========================================================= */
    function initSyntaxHighlighting() {
        // hljs is loaded with `defer` so it may not be ready yet on early DOMContentLoaded
        const run = () => {
            if (typeof window.hljs !== 'undefined' && typeof window.hljs.highlightAll === 'function') {
                window.hljs.highlightAll();
            }
        };
        if (typeof window.hljs !== 'undefined') {
            run();
        } else {
            window.addEventListener('load', run, { once: true });
        }
    }

    /* =========================================================
       DARK MODE TOGGLE
       ========================================================= */
    function initThemeToggle() {
        const themeToggleBtn = $('#themeToggle');
        if (!themeToggleBtn) return;
        const body = document.body;

        const setTheme = (mode) => {
            if (mode === 'dark') {
                body.classList.add('dark-mode');
                themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun" aria-hidden="true"></i>';
                themeToggleBtn.setAttribute('aria-pressed', 'true');
            } else {
                body.classList.remove('dark-mode');
                themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon" aria-hidden="true"></i>';
                themeToggleBtn.setAttribute('aria-pressed', 'false');
            }
            try { localStorage.setItem('ePortfolio_Theme', mode); } catch (e) { /* ignore quota errors */ }
        };

        // Initial state: localStorage > prefers-color-scheme
        let initial = 'light';
        try {
            const saved = localStorage.getItem('ePortfolio_Theme');
            if (saved === 'dark' || saved === 'light') {
                initial = saved;
            } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                initial = 'dark';
            }
        } catch (e) { /* ignore */ }
        setTheme(initial);

        themeToggleBtn.addEventListener('click', () => {
            const next = body.classList.contains('dark-mode') ? 'light' : 'dark';
            setTheme(next);
        });

        // Expose for keyboard shortcut
        window.__togglePortfolioTheme = () => themeToggleBtn.click();
    }

    /* =========================================================
       SCROLL: progress bar, navbar shrink, back-to-top, ScrollSpy
       ========================================================= */
    function initScrollFeatures() {
        const scrollProgress = $('#scroll-progress');
        const navbar    = $('#mainNav');
        const backToTop = $('#backToTop');
        const sections  = $$('main section[id], header[id]');
        const navLinks  = $$('.nav-link');

        if (!navbar) return;

        const onScroll = rafThrottle(() => {
            const docEl = document.documentElement;
            const scrollTop = docEl.scrollTop || document.body.scrollTop;
            const scrollHeight = docEl.scrollHeight - docEl.clientHeight;
            const scrollPercent = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

            if (scrollProgress) scrollProgress.style.width = scrollPercent + '%';

            navbar.classList.toggle('navbar-scrolled', scrollTop > 50);

            if (backToTop) {
                backToTop.style.display = scrollTop > 400 ? 'flex' : 'none';
            }

            // Active nav link (ScrollSpy)
            let currentSectionId = '';
            for (const sec of sections) {
                const top = sec.offsetTop - 150;
                if (scrollTop >= top) currentSectionId = sec.id;
            }
            navLinks.forEach((link) => {
                const href = link.getAttribute('href');
                link.classList.toggle('active', href === `#${currentSectionId}`);
            });
        });

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll(); // run once on init

        if (backToTop) {
            backToTop.addEventListener('click', () =>
                window.scrollTo({ top: 0, behavior: 'smooth' })
            );
        }
    }

    /* =========================================================
       KEYBOARD SHORTCUTS  (6 total: 1-5, T, D)
       ========================================================= */
    function initKeyboardShortcuts() {
        const toastEl = $('#shortcutToast');
        let toastTimer = null;

        const showToast = (label, keyHtml) => {
            if (!toastEl) return;
            toastEl.innerHTML = `<i class="fa-solid fa-keyboard me-2" aria-hidden="true"></i>
                <strong>${escapeHtml(label)}</strong>
                <span class="ms-2">${keyHtml}</span>`;
            toastEl.classList.add('is-visible');
            clearTimeout(toastTimer);
            toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 1600);
        };

        document.addEventListener('keydown', (e) => {
            // Ignore when modifier keys are held or typing in inputs
            if (e.ctrlKey || e.metaKey || e.altKey) return;
            const t = e.target;
            if (t && (
                ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName) ||
                t.isContentEditable
            )) return;

            const key = e.key.toLowerCase();

            // Section shortcuts 1-5
            if (key >= '1' && key <= '5') {
                const section = document.getElementById(`sec${key}`);
                if (section) {
                    e.preventDefault();
                    section.scrollIntoView({ behavior: 'smooth' });
                    const labels = {
                        '1': 'Full Stack',
                        '2': 'HTML',
                        '3': 'CSS',
                        '4': 'Bootstrap',
                        '5': 'JavaScript'
                    };
                    showToast(`Section ${key}: ${labels[key]}`, `<kbd>${key}</kbd>`);
                }
                return;
            }

            if (key === 't') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                showToast('Back to top', '<kbd>T</kbd>');
                return;
            }

            // 6th shortcut: D = toggle Dark Mode
            if (key === 'd') {
                e.preventDefault();
                if (typeof window.__togglePortfolioTheme === 'function') {
                    window.__togglePortfolioTheme();
                }
                const isDark = document.body.classList.contains('dark-mode');
                showToast(`${isDark ? 'Dark' : 'Light'} mode`, '<kbd>D</kbd>');
                return;
            }
        });
    }

    /* =========================================================
       CODE BLOCK COPY BUTTON
       ========================================================= */
    function initCopyButtons() {
        $$('.code-wrapper').forEach((wrapper) => {
            const codeEl = wrapper.querySelector('code');
            if (!codeEl) return;

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'copy-btn';
            btn.setAttribute('aria-label', 'Copy code to clipboard');
            btn.innerHTML = '<i class="fa-regular fa-copy" aria-hidden="true"></i> Copy';
            wrapper.appendChild(btn);

            btn.addEventListener('click', async () => {
                const text = codeEl.innerText;
                try {
                    if (navigator.clipboard && window.isSecureContext) {
                        await navigator.clipboard.writeText(text);
                    } else {
                        // Fallback for older browsers / insecure contexts
                        const ta = document.createElement('textarea');
                        ta.value = text;
                        ta.setAttribute('readonly', '');
                        ta.style.position = 'absolute';
                        ta.style.left = '-9999px';
                        document.body.appendChild(ta);
                        ta.select();
                        document.execCommand('copy');
                        document.body.removeChild(ta);
                    }
                    btn.innerHTML = '<i class="fa-solid fa-check text-success" aria-hidden="true"></i> Copied';
                } catch (err) {
                    btn.innerHTML = '<i class="fa-solid fa-xmark text-danger" aria-hidden="true"></i> Failed';
                }
                setTimeout(() => {
                    btn.innerHTML = '<i class="fa-regular fa-copy" aria-hidden="true"></i> Copy';
                }, 2000);
            });
        });
    }

    /* =========================================================
       INTERSECTION OBSERVER ANIMATIONS
       ========================================================= */
    function initIntersectionAnimations() {
        if (!('IntersectionObserver' in window)) return;

        // Concept / Practice cards fade-in on view (subtle enhancement)
        const fadeObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'fadeInUp 0.6s ease both';
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        $$('.concept-card, .practice-card').forEach((el) => fadeObserver.observe(el));
    }

    /* =========================================================
       SECTION 2: HTML FORM (validation + char counter)
       ========================================================= */
    function initContactForm() {
        const contactForm = $('#contactForm');
        const formMessage = $('#formMessage');
        const charCount   = $('#charCount');
        const formSuccess = $('#formSuccess');
        if (!contactForm) return;

        if (formMessage && charCount) {
            formMessage.addEventListener('input', () => {
                charCount.textContent = `${formMessage.value.length} / 150`;
            });
        }

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            e.stopPropagation();

            if (!contactForm.checkValidity()) {
                contactForm.classList.add('was-validated');
                // Focus the first invalid field for accessibility
                const firstInvalid = contactForm.querySelector(':invalid');
                if (firstInvalid && typeof firstInvalid.focus === 'function') firstInvalid.focus();
                return;
            }

            // Success path — show "Message sent successfully" alert
            if (formSuccess) formSuccess.classList.remove('d-none');
            contactForm.reset();
            if (charCount) charCount.textContent = '0 / 150';
            contactForm.classList.remove('was-validated');
            setTimeout(() => { if (formSuccess) formSuccess.classList.add('d-none'); }, 4000);
        });
    }

    /* =========================================================
       SECTION 2: HTML QUIZ
       ========================================================= */
    function initQuiz() {
        $$('.quiz-btn').forEach((btn) => {
            btn.addEventListener('click', (e) => {
                // Use currentTarget so clicks on icon children still work
                const button = e.currentTarget;
                const isCorrect = button.getAttribute('data-correct') === 'true';
                const targetBox = document.getElementById(button.getAttribute('data-target'));

                // Reset sibling buttons
                const siblings = button.parentElement.querySelectorAll('.quiz-btn');
                siblings.forEach((s) => {
                    s.classList.remove('btn-success', 'btn-danger', 'text-white');
                    s.classList.add('btn-outline-theme');
                });

                if (!targetBox) return;

                if (isCorrect) {
                    button.classList.remove('btn-outline-theme');
                    button.classList.add('btn-success', 'text-white');
                    targetBox.className = 'quiz-feedback mt-3 small p-3 rounded-3 text-center fw-bold bg-success text-white d-block';
                    targetBox.innerHTML = '<i class="fa-solid fa-circle-check me-2" aria-hidden="true"></i> Correct! The <code>alt</code> attribute provides text alternatives for screen readers.';
                } else {
                    button.classList.remove('btn-outline-theme');
                    button.classList.add('btn-danger', 'text-white');
                    targetBox.className = 'quiz-feedback mt-3 small p-3 rounded-3 text-center fw-bold bg-danger text-white d-block';
                    targetBox.innerHTML = '<i class="fa-solid fa-circle-xmark me-2" aria-hidden="true"></i> Incorrect. Try again!';
                }
            });
        });
    }

    /* =========================================================
       SECTION 3: CSS THEME SWITCHER (CSS Custom Properties)
       ========================================================= */
    function initCssThemeSwitcher() {
        const cssDemoBox = $('#cssDemoBox');
        if (!cssDemoBox) return;

        const setDemoColor = (color) => cssDemoBox.style.setProperty('--demo-color', color);

        const map = {
            btnThemePrimary: '#001f3f',
            btnThemeGreen:   '#198754',
            btnThemeRed:     '#dc3545'
        };
        Object.entries(map).forEach(([id, color]) => {
            const btn = document.getElementById(id);
            if (btn) btn.addEventListener('click', () => setDemoColor(color));
        });
    }

    /* =========================================================
       SECTION 5: TO-DO APP (XSS-safe + localStorage + confetti)
       Behaviour restored to match original: add via button OR Enter key,
       toggle complete with green check, delete with trash. Empty state hint.
       ========================================================= */
    function initTodoApp() {
        const taskInput   = $('#taskInput');
        const btnAddTask  = $('#btnAddTask');
        const taskList    = $('#taskList');
        const taskStats   = $('#taskStats');
        if (!taskInput || !btnAddTask || !taskList || !taskStats) return;

        const STORAGE_KEY = 'bj19ur_tasks';
        let tasks = [];
        try {
            tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
            if (!Array.isArray(tasks)) tasks = [];
        } catch (e) { tasks = []; }

        const persist = () => {
            try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); } catch (e) { /* ignore */ }
        };

        const renderTasks = () => {
            taskList.innerHTML = '';
            let completed = 0;

            if (tasks.length === 0) {
                const li = document.createElement('li');
                li.className = 'list-group-item bg-transparent text-muted-theme text-center py-4 border-0 empty-state';
                li.textContent = 'No tasks yet. Add one above!';
                taskList.appendChild(li);
            } else {
                tasks.forEach((task, index) => {
                    if (task.completed) completed++;

                    const li = document.createElement('li');
                    li.className = 'list-group-item bg-transparent border-theme py-3 d-flex justify-content-between align-items-center';

                    const span = document.createElement('span');
                    span.textContent = task.text; // textContent is XSS-safe
                    span.className = `fw-medium text-theme ${task.completed ? 'todo-completed' : ''}`;

                    const btnGroup = document.createElement('div');
                    btnGroup.className = 'd-flex gap-2';

                    const toggleBtn = document.createElement('button');
                    toggleBtn.type = 'button';
                    toggleBtn.className = `btn btn-sm rounded-circle ${task.completed ? 'btn-secondary' : 'btn-success'}`;
                    toggleBtn.innerHTML = task.completed
                        ? '<i class="fa-solid fa-rotate-left" aria-hidden="true"></i>'
                        : '<i class="fa-solid fa-check" aria-hidden="true"></i>';
                    toggleBtn.setAttribute('aria-label', task.completed ? 'Mark as incomplete' : 'Mark as complete');
                    toggleBtn.title = task.completed ? 'Undo' : 'Complete';
                    toggleBtn.addEventListener('click', () => toggleTask(index));

                    const delBtn = document.createElement('button');
                    delBtn.type = 'button';
                    delBtn.className = 'btn btn-sm btn-danger rounded-circle';
                    delBtn.innerHTML = '<i class="fa-solid fa-trash" aria-hidden="true"></i>';
                    delBtn.setAttribute('aria-label', 'Delete task');
                    delBtn.title = 'Delete';
                    delBtn.addEventListener('click', () => deleteTask(index));

                    btnGroup.appendChild(toggleBtn);
                    btnGroup.appendChild(delBtn);
                    li.appendChild(span);
                    li.appendChild(btnGroup);
                    taskList.appendChild(li);
                });
            }

            taskStats.textContent = `Total: ${tasks.length} | Done: ${completed}`;
            persist();
        };

        const addTask = () => {
            const val = taskInput.value.trim();
            if (!val) return;
            tasks.push({ text: val, completed: false }); // stored as plain text; rendered via textContent
            taskInput.value = '';
            renderTasks();
            taskInput.focus();
        };

        const toggleTask = (index) => {
            tasks[index].completed = !tasks[index].completed;
            if (tasks[index].completed) fireConfetti();
            renderTasks();
        };

        const deleteTask = (index) => {
            tasks.splice(index, 1);
            renderTasks();
        };

        btnAddTask.addEventListener('click', addTask);
        // Support BOTH keypress and keydown for Enter (some browsers ignore keypress on Enter inside form-floating)
        taskInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                addTask();
            }
        });

        renderTasks();
    }

    /* =========================================================
       CONFETTI ANIMATION (Vanilla canvas)
       ========================================================= */
    function fireConfetti() {
        const canvas = document.getElementById('confettiCanvas');
        if (!canvas || !canvas.getContext) return;
        const ctx = canvas.getContext('2d');
        const parent = canvas.parentElement;
        if (!parent) return;
        canvas.width  = parent.clientWidth;
        canvas.height = parent.clientHeight;

        const colors = ['#ffc107', '#001f3f', '#198754', '#dc3545', '#0dcaf0'];
        const pieces = [];
        for (let i = 0; i < 80; i++) {
            pieces.push({
                x: canvas.width / 2,
                y: canvas.height / 2 + 50,
                vx: (Math.random() - 0.5) * 15,
                vy: (Math.random() - 1) * 15 - 5,
                size: Math.random() * 6 + 4,
                color: colors[Math.floor(Math.random() * colors.length)]
            });
        }

        let frames = 0;
        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            pieces.forEach((p) => {
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.3;
                ctx.fillStyle = p.color;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
            });
            frames++;
            if (frames < 100) requestAnimationFrame(draw);
            else ctx.clearRect(0, 0, canvas.width, canvas.height);
        };
        requestAnimationFrame(draw);
    }

    /* =========================================================
       SECTION 1: FULL STACK INTERACTIVE DEMO
       Animates a packet: Frontend → Backend → Database → Backend → Frontend
       ========================================================= */
    function initFullStackDemo() {
        const demo       = $('#fullstackDemo');
        if (!demo) return;
        const sendBtn    = $('#btnSendRequest', demo);
        const resetBtn   = $('#btnResetDemo', demo);
        const wrapper    = $('#fsTrackWrapper', demo);
        const packet     = $('#fsPacket', demo);
        const statusMsg  = $('#fsStatusMessage', demo);
        const statusLog  = $('#fsStatusLog', demo);

        if (!sendBtn || !wrapper || !packet || !statusMsg || !statusLog) return;

        const layers = {
            frontend: $('#fsLayerFrontend', demo),
            backend:  $('#fsLayerBackend', demo),
            database: $('#fsLayerDatabase', demo)
        };

        let isRunning = false;

        /* Compute packet target position above a given layer card */
        const positionPacketOn = (layerKey) => {
            const layer = layers[layerKey];
            if (!layer || !wrapper) return;
            const wrapRect  = wrapper.getBoundingClientRect();
            const layerRect = layer.getBoundingClientRect();

            const isMobile = window.matchMedia('(max-width: 767.98px)').matches;

            if (isMobile) {
                // Move vertically along centered track
                const top  = (layerRect.top + layerRect.height / 2) - wrapRect.top;
                packet.style.top  = top + 'px';
                packet.style.left = '50%';
            } else {
                const left = (layerRect.left + layerRect.width / 2) - wrapRect.left;
                packet.style.left = left + 'px';
                packet.style.top  = '50%';
            }
        };

        const highlightLayer = (layerKey) => {
            Object.values(layers).forEach((el) => el && el.classList.remove('is-active'));
            if (layers[layerKey]) layers[layerKey].classList.add('is-active');
        };

        const clearHighlights = () => {
            Object.values(layers).forEach((el) => el && el.classList.remove('is-active'));
        };

        const setStatus = (icon, color, text) => {
            statusMsg.innerHTML = `<i class="${icon} me-2" style="color:${color}" aria-hidden="true"></i><span>${escapeHtml(text)}</span>`;
        };

        const logEntry = (text) => {
            const time = new Date().toLocaleTimeString([], { hour12: false });
            const entry = document.createElement('span');
            entry.className = 'log-entry';
            entry.innerHTML = `<span class="log-time">[${time}]</span>${escapeHtml(text)}`;
            statusLog.appendChild(entry);
            statusLog.scrollTop = statusLog.scrollHeight;
        };

        const resetDemo = () => {
            clearHighlights();
            packet.classList.remove('is-active', 'is-response');
            packet.style.left = '8%';
            packet.style.top  = '50%';
            setStatus('fa-solid fa-circle-info', 'var(--accent)', 'Idle — press Send Request to begin.');
            statusLog.innerHTML = '';
            isRunning = false;
            sendBtn.disabled = false;
            sendBtn.innerHTML = '<i class="fa-solid fa-paper-plane me-2" aria-hidden="true"></i>Send Request';
        };

        const runFlow = async () => {
            if (isRunning) return;
            isRunning = true;
            sendBtn.disabled = true;
            sendBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-2" aria-hidden="true"></i>Running...';
            statusLog.innerHTML = '';
            packet.classList.remove('is-response');

            // STEP 1 — Request initiated at Frontend
            highlightLayer('frontend');
            positionPacketOn('frontend');
            packet.classList.add('is-active');
            setStatus('fa-solid fa-paper-plane', '#1572b6', 'Request Sent — fetch() dispatched from Frontend');
            logEntry('Frontend: fetch("/api/users/1")');
            await wait(700);

            // STEP 2 — Frontend → Backend
            positionPacketOn('backend');
            await wait(900);
            highlightLayer('backend');
            setStatus('fa-solid fa-server', '#001f3f', 'Processing Request — Backend received the GET request');
            logEntry('Backend: GET /api/users/:id received');
            await wait(800);

            // STEP 3 — Backend → Database
            positionPacketOn('database');
            await wait(900);
            highlightLayer('database');
            setStatus('fa-solid fa-database', '#7952b3', 'Database Query — SELECT name FROM users WHERE id = ?');
            logEntry('Database: executing parameterized SQL query');
            await wait(900);

            // STEP 4 — Database → Backend (response)
            packet.classList.add('is-response');
            positionPacketOn('backend');
            await wait(900);
            highlightLayer('backend');
            setStatus('fa-solid fa-arrow-rotate-left', '#28a745', 'Response Returned — JSON payload built');
            logEntry('Backend: res.json({ name: "Sanjana" })');
            await wait(700);

            // STEP 5 — Backend → Frontend (final)
            positionPacketOn('frontend');
            await wait(900);
            highlightLayer('frontend');
            setStatus('fa-solid fa-check-circle', '#28a745', 'UI Updated — DOM rendered with data ✓');
            logEntry('Frontend: profileName.textContent = "Sanjana"');
            await wait(800);

            // Done
            packet.classList.remove('is-active');
            clearHighlights();
            isRunning = false;
            sendBtn.disabled = false;
            sendBtn.innerHTML = '<i class="fa-solid fa-rotate-right me-2" aria-hidden="true"></i>Send Again';
        };

        // Re-position packet on window resize so it stays anchored
        window.addEventListener('resize', rafThrottle(() => {
            if (!isRunning && packet.classList.contains('is-active')) {
                positionPacketOn('frontend');
            }
        }), { passive: true });

        sendBtn.addEventListener('click', runFlow);
        if (resetBtn) resetBtn.addEventListener('click', resetDemo);

        // Initial placement
        resetDemo();
    }

    /* =========================================================
       BOOT  (placed at END so all consts above are initialized)
       ========================================================= */
    function init() {
        initSyntaxHighlighting();
        initThemeToggle();
        initScrollFeatures();
        initKeyboardShortcuts();
        initCopyButtons();
        initIntersectionAnimations();
        initContactForm();
        initQuiz();
        initCssThemeSwitcher();
        initTodoApp();
        initFullStackDemo();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        // Script was loaded with `defer` — DOM is already parsed.
        init();
    }

})();
