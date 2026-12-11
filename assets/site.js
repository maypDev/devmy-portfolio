(function () {
  'use strict';

  function focusNoScroll(el) {
    if (!el || typeof el.focus !== 'function') return;
    try {
      el.focus({ preventScroll: true });
    } catch (_) {
      el.focus();
    }
  }

  // Selector de idioma: mejora progresiva para conservar ancla equivalente (sin redirección automática)
  var langSwitchLinks = Array.prototype.slice.call(
    document.querySelectorAll('a[data-lang-switch]')
  );
  var ALLOWED_HASHES = {
    '#inicio': true,
    '#proyectos': true,
    '#experiencia': true,
    '#voluntariado': true,
    '#docencia-comunidad': true,
    '#formacion': true,
    '#contacto': true,
  };

  langSwitchLinks.forEach(function (link) {
    var baseHref = link.getAttribute('href') || '';
    link.addEventListener('click', function () {
      var hash = window.location.hash;
      if (hash && ALLOWED_HASHES[hash] && baseHref.indexOf('#') === -1) {
        link.setAttribute('href', baseHref + hash);
      } else {
        link.setAttribute('href', baseHref);
      }
    });
  });

  // Menú móvil accesible
  var menuBtn = document.getElementById('mobile-menu-toggle');
  var menuPanel = document.getElementById('mobile-nav-panel');
  var menuCloseBtn = document.getElementById('mobile-menu-close');

  function closeMenu(restoreFocus) {
    if (!menuBtn || !menuPanel || menuPanel.hidden) return;
    menuPanel.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
    if (restoreFocus) {
      focusNoScroll(menuBtn);
    }
  }

  function openMenu() {
    if (!menuBtn || !menuPanel) return;
    closeKenai(false);
    menuPanel.hidden = false;
    menuBtn.setAttribute('aria-expanded', 'true');
    var firstLink = menuPanel.querySelector('a, button');
    focusNoScroll(firstLink);
  }

  if (menuBtn && menuPanel) {
    menuBtn.addEventListener('click', function () {
      if (menuPanel.hidden) {
        openMenu();
      } else {
        closeMenu(true);
      }
    });

    if (menuCloseBtn) {
      menuCloseBtn.addEventListener('click', function () {
        closeMenu(true);
      });
    }

    menuPanel.addEventListener('click', function (ev) {
      if (ev.target && ev.target.closest('a')) {
        closeMenu(false);
      }
    });
  }

  // Panel persistente de Kenai
  var kenaiBtn = document.getElementById('kenai-toggle');
  var kenaiPanel = document.getElementById('kenai-panel');
  var kenaiCloseBtn = document.getElementById('kenai-close');

  function closeKenai(restoreFocus) {
    if (!kenaiBtn || !kenaiPanel || kenaiPanel.hidden) return;
    kenaiPanel.hidden = true;
    kenaiBtn.setAttribute('aria-expanded', 'false');
    if (restoreFocus) {
      focusNoScroll(kenaiBtn);
    }
  }

  function openKenai() {
    if (!kenaiBtn || !kenaiPanel) return;
    closeMenu(false);
    kenaiPanel.hidden = false;
    kenaiBtn.setAttribute('aria-expanded', 'true');
    var firstAction = kenaiPanel.querySelector('a, button');
    focusNoScroll(firstAction || kenaiCloseBtn);
  }

  if (kenaiBtn && kenaiPanel) {
    kenaiBtn.addEventListener('click', function () {
      if (kenaiPanel.hidden) {
        openKenai();
      } else {
        closeKenai(true);
      }
    });

    if (kenaiCloseBtn) {
      kenaiCloseBtn.addEventListener('click', function () {
        closeKenai(true);
      });
    }

    kenaiPanel.addEventListener('click', function (ev) {
      if (ev.target && ev.target.closest('a')) {
        closeKenai(false);
      }
    });
  }

  // Experiencia: toggles accesibles localizados con teclado, foco y restauración sin mover scroll
  var aporteButtons = Array.prototype.slice.call(
    document.querySelectorAll('.aporte-toggle[aria-controls]')
  );

  function closeAporte(btn, restoreFocus) {
    var targetId = btn.getAttribute('aria-controls');
    var panel = targetId ? document.getElementById(targetId) : null;
    if (!panel || panel.hidden) return;
    panel.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    btn.textContent = btn.getAttribute('data-label-open') || 'View contribution';
    if (restoreFocus) {
      focusNoScroll(btn);
    }
  }

  function openAporte(btn) {
    var targetId = btn.getAttribute('aria-controls');
    var panel = targetId ? document.getElementById(targetId) : null;
    if (!panel) return;
    panel.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    btn.textContent = btn.getAttribute('data-label-close') || 'Hide contribution';
    focusNoScroll(panel);
  }

  aporteButtons.forEach(function (btn) {
    var targetId = btn.getAttribute('aria-controls');
    var panel = targetId ? document.getElementById(targetId) : null;

    btn.addEventListener('click', function () {
      if (!panel) return;
      if (panel.hidden) {
        openAporte(btn);
      } else {
        closeAporte(btn, true);
      }
    });

    if (panel) {
      var closeInside = panel.querySelector('.aporte-close');
      if (closeInside) {
        closeInside.addEventListener('click', function () {
          closeAporte(btn, true);
        });
      }
    }
  });

  // Contacto: copiar correo con confirmación fiel y fallback accesible
  var copyEmailBtn = document.getElementById('copy-email-btn');
  var copyEmailStatus = document.getElementById('copy-email-status');
  var publicEmailText = document.getElementById('public-email-text');

  function fallbackCopyEmail(email) {
    var copied = false;
    try {
      var ta = document.createElement('textarea');
      ta.value = email;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, email.length);
      copied = Boolean(document.execCommand && document.execCommand('copy'));
      document.body.removeChild(ta);
    } catch (_) {
      copied = false;
    }
    if (!copied && publicEmailText && window.getSelection && document.createRange) {
      try {
        var range = document.createRange();
        range.selectNodeContents(publicEmailText);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      } catch (_) {
        // selección manual disponible
      }
    }
    return copied;
  }

  if (copyEmailBtn && !copyEmailBtn.disabled) {
    copyEmailBtn.addEventListener('click', function () {
      var email = copyEmailBtn.getAttribute('data-email');
      var okMsg = copyEmailBtn.getAttribute('data-copied-msg') || '';
      var fallbackMsg = copyEmailBtn.getAttribute('data-fallback-msg') || '';
      if (!email) return;

      var report = function (success) {
        if (!copyEmailStatus) return;
        copyEmailStatus.textContent = success ? okMsg : fallbackMsg;
        copyEmailStatus.classList.toggle('contact-email-note--ok', success);
      };

      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(email).then(
          function () {
            report(true);
          },
          function () {
            report(fallbackCopyEmail(email));
          }
        );
      } else {
        report(fallbackCopyEmail(email));
      }
    });
  }

  // Formulario de contacto: opt-in Formspree (HTTPS formspree.io/f/ID) o fallback sin envío
  var contactForm = document.getElementById('contact-form');
  var FORMSPREE_RE = /^https:\/\/formspree\.io\/f\/[A-Za-z0-9]{6,32}$/;

  if (contactForm) {
    var formActive = contactForm.getAttribute('data-formspree-active') === 'true';
    var submitBtn = document.getElementById('contact-submit-btn');
    var statusEl = document.getElementById('contact-form-status');
    var fallbackBox = document.getElementById('contact-form-fallback');
    var submitting = false;

    function setFormStatus(message, kind) {
      if (!statusEl) return;
      statusEl.textContent = message || '';
      statusEl.classList.remove('form-status--ok', 'form-status--error');
      if (kind === 'ok') statusEl.classList.add('form-status--ok');
      if (kind === 'error') statusEl.classList.add('form-status--error');
    }

    contactForm.addEventListener('submit', function (ev) {
      ev.preventDefault();

      if (!formActive) {
        return;
      }

      if (submitting) {
        return;
      }

      var endpoint = (contactForm.getAttribute('action') || '').trim();
      if (!FORMSPREE_RE.test(endpoint)) {
        setFormStatus(contactForm.getAttribute('data-err-send') || '', 'error');
        if (fallbackBox) fallbackBox.hidden = false;
        return;
      }

      var nameInput = contactForm.querySelector('[name="name"]');
      var emailInput = contactForm.querySelector('[name="email"]');
      var msgInput = contactForm.querySelector('[name="message"]');

      var nameVal = nameInput ? nameInput.value.trim() : '';
      var emailVal = emailInput ? emailInput.value.trim() : '';
      var msgVal = msgInput ? msgInput.value.trim() : '';

      if (!nameVal) {
        setFormStatus(contactForm.getAttribute('data-err-name') || '', 'error');
        focusNoScroll(nameInput);
        return;
      }

      if (!emailVal || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(emailVal)) {
        setFormStatus(contactForm.getAttribute('data-err-email') || '', 'error');
        focusNoScroll(emailInput);
        return;
      }

      if (!msgVal) {
        setFormStatus(contactForm.getAttribute('data-err-message') || '', 'error');
        focusNoScroll(msgInput);
        return;
      }

      if (typeof window.fetch !== 'function') {
        contactForm.submit();
        return;
      }

      submitting = true;
      contactForm.setAttribute('aria-busy', 'true');
      if (fallbackBox) fallbackBox.hidden = true;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = contactForm.getAttribute('data-sending-label') || 'Sending…';
      }
      setFormStatus(contactForm.getAttribute('data-sending-label') || '', '');

      window
        .fetch(endpoint, {
          method: 'POST',
          body: new window.FormData(contactForm),
          headers: { Accept: 'application/json' },
        })
        .then(function (res) {
          return res
            .json()
            .catch(function () {
              return null;
            })
            .then(function (payload) {
              var hasErrors = Boolean(payload && Array.isArray(payload.errors) && payload.errors.length > 0);
              if (res.ok && payload && !hasErrors) {
                contactForm.reset();
                setFormStatus(contactForm.getAttribute('data-success-msg') || '', 'ok');
              } else {
                setFormStatus(contactForm.getAttribute('data-err-send') || '', 'error');
                if (fallbackBox) fallbackBox.hidden = false;
              }
            });
        })
        .catch(function () {
          setFormStatus(contactForm.getAttribute('data-err-send') || '', 'error');
          if (fallbackBox) fallbackBox.hidden = false;
        })
        .finally(function () {
          submitting = false;
          contactForm.removeAttribute('aria-busy');
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = contactForm.getAttribute('data-submit-label') || 'Send';
          }
        });
    });
  }

  // Cierre con Escape restaurando foco al activador sin reiniciar scroll
  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Escape') return;

    if (kenaiPanel && !kenaiPanel.hidden) {
      ev.preventDefault();
      closeKenai(true);
      return;
    }

    if (menuPanel && !menuPanel.hidden) {
      ev.preventDefault();
      closeMenu(true);
      return;
    }

    var active = document.activeElement;
    for (var i = 0; i < aporteButtons.length; i++) {
      var btn = aporteButtons[i];
      var panelId = btn.getAttribute('aria-controls');
      var panel = panelId ? document.getElementById(panelId) : null;
      if (panel && !panel.hidden && (active === btn || panel.contains(active))) {
        ev.preventDefault();
        closeAporte(btn, true);
        return;
      }
    }
  });

  // Cierre al hacer clic fuera de Kenai o menú móvil
  document.addEventListener('click', function (ev) {
    var target = ev.target;
    if (
      kenaiPanel &&
      !kenaiPanel.hidden &&
      !kenaiPanel.contains(target) &&
      kenaiBtn &&
      !kenaiBtn.contains(target)
    ) {
      closeKenai(false);
    }
    if (
      menuPanel &&
      !menuPanel.hidden &&
      !menuPanel.contains(target) &&
      menuBtn &&
      !menuBtn.contains(target)
    ) {
      closeMenu(false);
    }
  });

  // Si se amplía a escritorio, cierra el menú móvil automáticamente
  if (typeof window.matchMedia === 'function') {
    var desktopMq = window.matchMedia('(min-width: 48rem)');
    var onMqChange = function (e) {
      if (e.matches) {
        closeMenu(false);
      }
    };
    if (typeof desktopMq.addEventListener === 'function') {
      desktopMq.addEventListener('change', onMqChange);
    }
  }
})();
