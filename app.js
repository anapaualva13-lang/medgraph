// ============================================
// MEDGRAPH ANALYTICS - JAVASCRIPT PRINCIPAL
// Validaciones y funcionalidades interactivas
// ============================================

const GOOGLE_SHEETS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbxI3jJf9etof8dwCV9DJQ1hwaB4esSi9h5RAxYWCBuQXO5sfB9wZHrt4j6WSxQMa2nG/exec';
const MEDGRAPH_USER_NAME_KEY = 'medgraphUserName';

// Esperar a que el DOM este completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // DATOS DEL USUARIO EN LA LANDING
    // ============================================
    let userName = getStoredUserName();

    function getStoredUserName() {
        return localStorage.getItem(MEDGRAPH_USER_NAME_KEY) || '';
    }

    function saveUserName(name) {
        const cleanName = cleanUserName(name);
        if (!cleanName) return '';

        localStorage.setItem(MEDGRAPH_USER_NAME_KEY, cleanName);
        userName = cleanName;
        updatePersonalizedTexts();
        return cleanName;
    }

    function cleanUserName(name) {
        return String(name || '')
            .replace(/^(soy|me llamo|mi nombre es)\s+/i, '')
            .trim()
            .split(/\s+/)
            .slice(0, 3)
            .join(' ');
    }

    function getUserGreeting() {
        return userName ? `${userName}, ` : '';
    }

    function updatePersonalizedTexts() {
        const nombreInput = document.getElementById('nombre');
        const formSubtitle = document.querySelector('.form-subtitle');

        if (nombreInput && userName && !nombreInput.value.trim()) {
            nombreInput.value = userName;
        }

        if (formSubtitle && userName) {
            formSubtitle.textContent = `${userName}, descubre como mejorar la comunicacion con tus pacientes y optimizar el seguimiento de sus resultados.`;
        }
    }

    updatePersonalizedTexts();

    // ============================================
    // SMOOTH SCROLL PARA NAVEGACION
    // ============================================
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // ============================================
    // BOTON "LEER MAS" EN SECCION SOLUCIONES
    // ============================================
    const leerMasBtn = document.getElementById('leer-mas-btn');
    const extraText = document.getElementById('extra-text');
    
    if (leerMasBtn && extraText) {
        leerMasBtn.addEventListener('click', function() {
            if (extraText.style.display === 'none') {
                extraText.style.display = 'block';
                leerMasBtn.textContent = 'Leer menos';
                
                extraText.style.opacity = '0';
                setTimeout(() => {
                    extraText.style.transition = 'opacity 0.5s ease';
                    extraText.style.opacity = '1';
                }, 10);
            } else {
                extraText.style.opacity = '0';
                setTimeout(() => {
                    extraText.style.display = 'none';
                    leerMasBtn.textContent = 'Leer mas...';
                }, 500);
            }
        });
    }

    // ============================================
    // VALIDACION DEL FORMULARIO DE BETA
    // ============================================
    const form = document.getElementById('beta-form');
    
    if (form) {
        const nombreField = document.getElementById('nombre');

        if (nombreField) {
            nombreField.addEventListener('input', function() {
                const typedName = this.value.trim();
                if (typedName.length >= 3 && validarNombre(typedName)) {
                    saveUserName(typedName);
                }
            });
        }

        form.addEventListener('submit', function(e) {
            e.preventDefault();
            clearErrors();
            
            let isValid = true;
            
            const nombre = document.getElementById('nombre');
            if (!validarNombre(nombre.value)) {
                mostrarError('nombre-error', 'Por favor ingrese un nombre valido (minimo 3 caracteres, solo letras)');
                isValid = false;
            }
            
            const institucion = document.getElementById('institucion');
            if (!validarInstitucion(institucion.value)) {
                mostrarError('institucion-error', 'Por favor seleccione el tipo de institucion');
                isValid = false;
            }
            
            const intereses = document.querySelectorAll('input[name="intereses"]:checked');
            if (!validarIntereses(intereses)) {
                mostrarError('intereses-error', 'Seleccione al menos una opcion de interes');
                isValid = false;
            }
            
            const modalidadAsesoria = document.querySelector('input[name="modalidad-asesoria"]:checked');

            if (!validarModalidadAsesoria(modalidadAsesoria)) {
                mostrarError('modalidad-asesoria-error', 'Seleccione la modalidad de asesoria');
                isValid = false;
            }
            
            if (isValid) {
                enviarFormulario();
            }
        });
        
        document.getElementById('nombre').addEventListener('blur', function() {
            if (this.value && !validarNombre(this.value)) {
                mostrarError('nombre-error', 'Nombre invalido');
            } else {
                clearError('nombre-error');
            }
        });
        
        document.getElementById('institucion').addEventListener('change', function() {
            if (this.value) {
                clearError('institucion-error');
            }
        });
    }
    
    // ============================================
    // FUNCIONES DE VALIDACION
    // ============================================
    function validarNombre(nombre) {
        nombre = nombre.trim();
        if (nombre.length < 3) return false;
        const regex = /^[a-záéíóúñÁÉÍÓÚÑ\s]+$/i;
        return regex.test(nombre);
    }
    
    function validarInstitucion(institucion) {
        return institucion !== '' && institucion !== null;
    }
    
    function validarIntereses(intereses) {
        return intereses.length > 0;
    }
    
    function validarModalidadAsesoria(modalidadAsesoria) {
        return modalidadAsesoria !== null;
    }
    
    // ============================================
    // FUNCIONES DE MANEJO DE ERRORES
    // ============================================
    function mostrarError(errorId, mensaje) {
        const errorElement = document.getElementById(errorId);
        if (errorElement) {
            errorElement.textContent = mensaje;
            errorElement.style.display = 'block';
            
            const inputId = errorId.replace('-error', '');
            const input = document.getElementById(inputId);
            if (input) {
                input.style.borderColor = '#FF6B6B';
            }
        }
    }
    
    function clearError(errorId) {
        const errorElement = document.getElementById(errorId);
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.style.display = 'none';
            
            const inputId = errorId.replace('-error', '');
            const input = document.getElementById(inputId);
            if (input) {
                input.style.borderColor = '#D8E2F0';
            }
        }
    }
    
    function clearErrors() {
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(error => {
            error.textContent = '';
            error.style.display = 'none';
        });
        
        const inputs = form.querySelectorAll('.form-input, .form-select');
        inputs.forEach(input => {
            input.style.borderColor = '#D8E2F0';
        });
    }
    
    // ============================================
    // FUNCION DE ENVIO DEL FORMULARIO
    // ============================================
    async function enviarFormulario() {
        const nombre = document.getElementById('nombre').value.trim();
        const institucion = document.getElementById('institucion').value;
        const intereses = Array.from(document.querySelectorAll('input[name="intereses"]:checked'))
            .map(checkbox => checkbox.value);
        const modalidadAsesoria = document.querySelector('input[name="modalidad-asesoria"]:checked').value;

        saveUserName(nombre);

        const payload = {
            fecha: new Date().toISOString(),
            nombre,
            institucion,
            intereses: intereses.join(', '),
            asesoria: modalidadAsesoria,
            'Nombre completo': nombre,
            'Tipo de institucion': institucion,
            'Intereses demo': intereses.join(', '),
            'Preferencia de asesoria': modalidadAsesoria,
            origen: 'Landing MedGraph Analytics',
            estado: 'Nuevo',
            userAgent: navigator.userAgent
        };

        const submitBtn = form.querySelector('.btn-submit');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando...';

        try {
            if (GOOGLE_SHEETS_WEB_APP_URL) {
                await enviarAGoogleSheets(payload);
            } else {
                console.info('Configura GOOGLE_SHEETS_WEB_APP_URL para guardar en Google Sheets.', payload);
            }

            alert(`Solicitud enviada correctamente.\n\n${nombre}, nos comunicaremos contigo pronto para coordinar la demo.`);
            form.reset();
        } catch (error) {
            console.error('Error al enviar formulario:', error);
            alert('No pudimos enviar la solicitud en este momento. Intentalo nuevamente.');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    }

    async function enviarAGoogleSheets(payload) {
        try {
            await fetch(GOOGLE_SHEETS_WEB_APP_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: {
                    'Content-Type': 'text/plain;charset=utf-8'
                },
                body: JSON.stringify(payload)
            });
            return;
        } catch (error) {
            console.warn('Envio por fetch no disponible; usando formulario oculto.', error);
        }

        return new Promise((resolve) => {
            const iframeName = 'medgraph-sheets-target';
            let iframe = document.querySelector(`iframe[name="${iframeName}"]`);

            if (!iframe) {
                iframe = document.createElement('iframe');
                iframe.name = iframeName;
                iframe.style.display = 'none';
                document.body.appendChild(iframe);
            }

            const sheetsForm = document.createElement('form');
            sheetsForm.method = 'POST';
            sheetsForm.action = GOOGLE_SHEETS_WEB_APP_URL;
            sheetsForm.target = iframeName;
            sheetsForm.style.display = 'none';

            Object.entries(payload).forEach(([key, value]) => {
                const input = document.createElement('input');
                input.type = 'hidden';
                input.name = key;
                input.value = value || '';
                sheetsForm.appendChild(input);
            });

            document.body.appendChild(sheetsForm);
            sheetsForm.submit();

            setTimeout(() => {
                sheetsForm.remove();
                resolve();
            }, 1500);
        });
    }
    
    // ============================================
    // ANIMACIONES AL HACER SCROLL
    // ============================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    const sections = document.querySelectorAll('.section-plataforma, .section-soluciones, .section-beta');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(1.875rem)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
    
    // ============================================
    // EFECTO PARALLAX EN HERO
    // ============================================
    window.addEventListener('scroll', function() {
        const hero = document.querySelector('.hero');
        if (hero) {
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.5;
            hero.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        }
    });
    
    console.log('%c¡Bienvenido a MEDGRAPH ANALYTICS!', 
                'font-size: 20px; color: #2563EB; font-weight: bold;');
    console.log('%cDesarrollado para Comunidad Digital III - UPC', 
                'font-size: 14px; color: #2C3E50;');
    
    // ============================================
    // CHATBOT MEDGRAPH
    // ============================================
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatbotBox = document.getElementById('chatbot-box');
    const chatbotBody = document.getElementById('chatbot-body');
    const chatInput = document.getElementById('chat-input');
    const sendChat = document.getElementById('send-chat');

    const quickQuestions = [
        {
            label: 'Que es MedGraph',
            message: '¿Que es MedGraph Analytics?',
            response: () => `${getUserGreeting()}MedGraph Analytics es una propuesta HealthTech que busca convertir informacion clinica compleja en visualizaciones mas faciles de entender. La idea es apoyar la comunicacion entre medico y paciente mediante dashboards, alertas simuladas y reportes claros. En esta version se presenta como demo academica, por lo que no reemplaza el criterio de un profesional de salud.`
        },
        {
            label: 'Version beta',
            message: '¿Como funciona la version beta?',
            response: () => `${getUserGreeting()}la version beta permite registrar una solicitud de demo desde el formulario. Esa informacion sirve para organizar interesados, tipo de institucion, modalidad de asesoria y funciones que desean conocer. En el prototipo, este registro puede conectarse con Google Sheets para ordenar las solicitudes sin manejar datos clinicos reales.`
        },
        {
            label: 'Beneficios para clinicas',
            message: '¿Que beneficios ofrece a clinicas?',
            response: () => `${getUserGreeting()}para una clinica, MedGraph puede ayudar a presentar resultados de forma visual, reducir confusiones en la explicacion al paciente y ordenar informacion de seguimiento. Tambien permite mostrar indicadores de riesgo de manera sencilla para apoyar una conversacion mas clara durante la atencion.`
        },
        {
            label: 'Datos que registra',
            message: '¿Que datos registra la landing?',
            response: () => `${getUserGreeting()}la landing registra solo datos de contacto y preferencia de demo: nombre, tipo de institucion, intereses y modalidad de asesoria. No se deben ingresar historias clinicas, diagnosticos reales ni informacion sensible de pacientes durante la presentacion.`
        },
        {
            label: 'Solicitar demo',
            message: '¿Como solicito una demo?',
            response: () => `${getUserGreeting()}puedes ir a la seccion "Beta", completar tu nombre, elegir el tipo de institucion, marcar que funciones te interesan y seleccionar si prefieres asesoria virtual o presencial. Luego presionas "Enviar" y la solicitud queda registrada para coordinar la demo.`
        },
        {
            label: 'Privacidad',
            message: '¿MedGraph usa datos clinicos reales?',
            response: () => `${getUserGreeting()}en esta version de presentacion no se trabaja con datos clinicos reales. La demo debe usarse con informacion de ejemplo o anonimizada. Esto es importante porque MedGraph esta pensado como prototipo academico y no como sistema medico productivo.`
        }
    ];

    if (chatbotToggle && chatbotBox) {
        applyChatbotOptionsStyle();
        initializeChatbot();

        chatbotToggle.addEventListener('click', function() {
            chatbotBox.style.display = chatbotBox.style.display === 'block' ? 'none' : 'block';
            if (chatbotBox.style.display === 'block') {
                setTimeout(() => chatInput && chatInput.focus(), 100);
            }
        });
    }

    if (sendChat && chatInput && chatbotBody) {
        sendChat.addEventListener('click', function() {
            sendUserChatMessage(chatInput.value);
        });

        chatInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                sendUserChatMessage(chatInput.value);
            }
        });
    }

    function applyChatbotOptionsStyle() {
        if (chatbotBox) {
            chatbotBox.style.width = 'min(430px, calc(100vw - 2rem))';
            chatbotBox.style.borderRadius = '1.2rem';
            chatbotBox.style.boxShadow = '0 18px 45px rgba(15, 23, 42, 0.24)';
        }

        if (chatbotBody) {
            chatbotBody.style.minHeight = '360px';
            chatbotBody.style.maxHeight = '430px';
            chatbotBody.style.backgroundColor = '#F6F7FB';
        }

        if (chatInput) {
            chatInput.placeholder = 'Escribe tu mensaje...';
        }
    }

    function initializeChatbot() {
        if (!chatbotBody) return;

        chatbotBody.innerHTML = '';
        appendBotMessage(`Hola${userName ? `, ${userName}` : ''}. Soy MedBot, el asistente de MedGraph Analytics.`);
        appendBotMessage(userName
            ? 'Para ayudarte mejor, puedes elegir una opcion.'
            : 'Para ayudarte mejor, puedes elegir una opcion o escribir tu nombre en el campo Usuario de la barra superior.');
        appendQuickOptions(true);
    }

    function appendQuickOptions(scrollAfter = false) {
        removeQuickOptions();

        const optionsBox = document.createElement('div');
        optionsBox.className = 'chat-options';
        optionsBox.style.background = '#EFEFF4';
        optionsBox.style.borderRadius = '0.9rem';
        optionsBox.style.padding = '0.75rem';
        optionsBox.style.margin = '0 2.6rem 1rem 0';
        optionsBox.style.display = 'flex';
        optionsBox.style.flexDirection = 'column';
        optionsBox.style.gap = '0.45rem';

        const title = document.createElement('div');
        title.textContent = 'Elige una opcion:';
        title.style.fontSize = '0.8rem';
        title.style.fontWeight = '600';
        title.style.color = '#1A3A5C';
        title.style.marginBottom = '0.15rem';
        optionsBox.appendChild(title);

        quickQuestions.forEach(item => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'chat-option-btn';
            button.textContent = item.label;
            button.style.border = 'none';
            button.style.background = '#FFFFFF';
            button.style.color = '#111827';
            button.style.borderRadius = '0.45rem';
            button.style.padding = '0.65rem 0.8rem';
            button.style.fontSize = '0.84rem';
            button.style.fontWeight = '700';
            button.style.cursor = 'pointer';
            button.style.transition = 'all 0.2s ease';
            button.style.width = '100%';
            button.style.textAlign = 'center';

            button.addEventListener('mouseenter', () => {
                button.style.background = '#E5EDFF';
                button.style.color = '#2563EB';
            });
            button.addEventListener('mouseleave', () => {
                button.style.background = '#FFFFFF';
                button.style.color = '#111827';
            });
            button.addEventListener('click', () => {
                sendUserChatMessage(item.message);
            });

            optionsBox.appendChild(button);
        });

        chatbotBody.appendChild(optionsBox);
        if (scrollAfter) scrollChatToBottom();
    }

    function removeQuickOptions() {
        if (!chatbotBody) return;
        chatbotBody.querySelectorAll('.chat-options').forEach(options => options.remove());
    }

    function sendUserChatMessage(message) {
        const originalMessage = String(message || '').trim();
        if (!originalMessage || !chatbotBody) return;

        removeQuickOptions();
        appendUserMessage(originalMessage);
        if (chatInput) chatInput.value = '';

        const nameDetected = detectUserName(originalMessage);
        if (nameDetected) {
            const savedName = saveUserName(nameDetected);
            const botBubble = appendBotMessage(`Perfecto, ${savedName}. Desde ahora usare tu nombre para orientarte mejor dentro de MedGraph.`);
            appendBotImage('images/demo.png', 'Imagen de apoyo de MedGraph Analytics');
            appendQuickOptions(false);
            focusBotResponse(botBubble);
            return;
        }

        const response = getChatbotResponse(originalMessage);
        const botBubble = appendBotMessage(response);
        const botImage = getChatbotImage(originalMessage);
        appendBotImage(botImage.src, botImage.alt);
        appendQuickOptions(false);
        focusBotResponse(botBubble);
    }

    function detectUserName(message) {
        const match = message.match(/^(soy|me llamo|mi nombre es)\s+([a-záéíóúñÁÉÍÓÚÑ\s]{3,60})$/i);
        return match ? match[2] : '';
    }

    function getChatbotResponse(message) {
        const normalized = normalizeText(message);
        const quickMatch = quickQuestions.find(item => normalizeText(item.message) === normalized);
        if (quickMatch) return quickMatch.response();

        if (normalized.includes('nombre')) {
            return userName
                ? `Te tengo registrado como ${userName}. Si deseas cambiarlo, puedes actualizar el campo Usuario en la barra superior.`
                : 'Todavia no tengo tu nombre. Puedes escribirlo en el campo Usuario de la barra superior para personalizar la experiencia.';
        }

        if (normalized.includes('diagnostico') || normalized.includes('diagnosticos')) {
            return `${getUserGreeting()}MedGraph puede mostrar diagnosticos o resultados de ejemplo en un formato visual para que sean mas comprensibles. Lo importante es que la plataforma no diagnostica por si sola; funciona como apoyo para explicar informacion que debe revisar un profesional de salud.`;
        }

        if (normalized.includes('resultado') || normalized.includes('reporte')) {
            return `${getUserGreeting()}la demo permite representar resultados mediante tarjetas, indicadores y un reporte visual. Esto ayuda a que el paciente entienda mejor que valores estan normales, cuales requieren atencion y que recomendaciones generales se muestran en el prototipo.`;
        }

        if (normalized.includes('alerta') || normalized.includes('riesgo')) {
            return `${getUserGreeting()}las alertas de MedGraph se muestran como simulaciones para indicar niveles de riesgo bajo, medio o alto. Su objetivo es facilitar la lectura visual, no reemplazar una evaluacion medica real.`;
        }

        if (normalized.includes('google') || normalized.includes('sheets') || normalized.includes('hoja')) {
            return `${getUserGreeting()}la landing puede enviar las solicitudes de la version beta a Google Sheets mediante Apps Script. Esto permite ordenar los registros del formulario de manera simple para la presentacion del proyecto.`;
        }

        if (normalized.includes('paciente') || normalized.includes('medico')) {
            return `${getUserGreeting()}MedGraph esta pensado para mejorar la comunicacion entre medico y paciente. El medico puede usar visualizaciones para explicar mejor la informacion, mientras que el paciente puede comprender su seguimiento sin depender solo de terminos tecnicos.`;
        }

        if (normalized.includes('demo') || normalized.includes('beta')) {
            return quickQuestions.find(item => item.label === 'Version beta').response();
        }

        return `${getUserGreeting()}puedo ayudarte con informacion sobre MedGraph, la version beta, privacidad, beneficios para clinicas, reportes, alertas o Google Sheets. Selecciona una opcion para guiarte mejor.`;
    }

    function getChatbotImage(message) {
        const normalized = normalizeText(message);
        const imageMap = [
            {
                test: text => text.includes('version beta') || text.includes('beta'),
                src: 'images/beta.png',
                alt: 'Imagen de la version beta de MedGraph Analytics'
            },
            {
                test: text => text.includes('beneficios') || text.includes('clinicas') || text.includes('clinica'),
                src: 'images/beneficio.png',
                alt: 'Imagen de beneficios para clinicas'
            },
            {
                test: text => text.includes('datos que registra') || text.includes('datos') || text.includes('registra'),
                src: 'images/registra.png',
                alt: 'Imagen sobre datos que registra la landing'
            },
            {
                test: text => text.includes('solicito') || text.includes('solicitar') || text.includes('solicitud') || text.includes('demo'),
                src: 'images/solicitar.png',
                alt: 'Imagen sobre solicitud de demo'
            },
            {
                test: text => text.includes('privacidad') || text.includes('datos clinicos reales'),
                src: 'images/privacidad.png',
                alt: 'Imagen sobre privacidad en MedGraph'
            },
            {
                test: text => text.includes('que es medgraph') || text.includes('medgraph analytics'),
                src: 'images/demo.png',
                alt: 'Imagen general de MedGraph Analytics'
            }
        ];
        return imageMap.find(item => item.test(normalized)) || {
            src: 'images/demo.png',
            alt: 'Imagen de apoyo de MedGraph Analytics'
        };
    }

    function appendBotMessage(text) {
        const botReply = document.createElement('div');
        botReply.classList.add('bot-message');
        botReply.style.backgroundColor = '#EFEFF4';
        botReply.style.color = '#111827';
        botReply.style.borderRadius = '0.9rem';
        botReply.style.marginRight = '2.6rem';
        botReply.style.lineHeight = '1.5';
        botReply.innerHTML = formatBotMessage(text);
        chatbotBody.appendChild(botReply);
        scrollChatToBottom();
        return botReply;
    }

    function appendBotImage(src, alt) {
        const imageBox = document.createElement('div');
        imageBox.classList.add('bot-message');
        imageBox.style.backgroundColor = '#FFFFFF';
        imageBox.style.marginRight = '2.6rem';
        imageBox.style.padding = '0.5rem';
        imageBox.style.borderRadius = '0.9rem';

        const image = document.createElement('img');
        image.src = src;
        image.alt = alt;
        image.style.width = '100%';
        image.style.borderRadius = '0.7rem';
        image.style.display = 'block';

        imageBox.appendChild(image);
        chatbotBody.appendChild(imageBox);
        scrollChatToBottom();
        return imageBox;
    }

    function formatBotMessage(text) {
        const keywords = [
            'MedGraph Analytics',
            'HealthTech',
            'informacion clinica',
            'visualizaciones',
            'medico y paciente',
            'dashboards',
            'alertas simuladas',
            'reportes claros',
            'demo academica',
            'version beta',
            'solicitud de demo',
            'formulario',
            'tipo de institucion',
            'modalidad de asesoria',
            'Google Sheets',
            'datos clinicos reales',
            'datos de contacto',
            'intereses',
            'privacidad',
            'resultados',
            'indicadores de riesgo',
            'diagnosticos',
            'profesional de salud'
        ];
        let formatted = escapeHtml(text);
        keywords.forEach(keyword => {
            const regex = new RegExp(`\\b(${escapeRegExp(keyword)})\\b`, 'gi');
            formatted = formatted.replace(regex, '<strong>$1</strong>');
        });
        return formatted;
    }

    function escapeHtml(value) {
        return String(value || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    function escapeRegExp(value) {
        return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    function appendUserMessage(text) {
        const userBubble = document.createElement('div');
        userBubble.classList.add('bot-message');
        userBubble.style.backgroundColor = '#2563EB';
        userBubble.style.color = 'white';
        userBubble.style.marginLeft = '3.2rem';
        userBubble.style.marginRight = '0';
        userBubble.style.borderRadius = '0.9rem';
        userBubble.style.lineHeight = '1.5';
        userBubble.textContent = text;
        chatbotBody.appendChild(userBubble);
        scrollChatToBottom();
    }

    function normalizeText(value) {
        return String(value || '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[¿?.,;:!]/g, '')
            .trim();
    }

    function scrollChatToBottom() {
        chatbotBody.scrollTop = chatbotBody.scrollHeight;
    }

    function focusBotResponse(botBubble) {
        if (!botBubble) return;
        setTimeout(() => {
            botBubble.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 80);
    }
});

// ============================================
// PREVENIR ENVIO ACCIDENTAL DEL FORMULARIO
// ============================================
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type === 'text' && e.target.id !== 'chat-input') {
        e.preventDefault();
    }
});

// ============================================
// MANEJO DE ERRORES GLOBALES
// ============================================
window.addEventListener('error', function(e) {
    console.error('Error detectado:', e.message);
});
