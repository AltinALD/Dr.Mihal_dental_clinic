/**
 * Dr. Milan Dental Clinic — Main JS
 */

(function () {
  'use strict';

  const config = window.SITE_CONFIG || {};
  const LANG_KEY = 'drmilan-lang';
  let currentLang = localStorage.getItem(LANG_KEY) || config.defaultLang || 'mk';

  function t(key) {
    const keys = key.split('.');
    let val = I18N[currentLang];
    for (const k of keys) {
      val = val?.[k];
    }
    if (val === undefined) {
      let fallback = I18N.mk || I18N.en;
      for (const k of keys) {
        fallback = fallback?.[k];
      }
      return fallback ?? key;
    }
    return val;
  }

  function applyLanguage(lang) {
    if (!I18N[lang]) lang = 'mk';
    currentLang = lang;
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const text = t(el.dataset.i18n);
      if (text) el.textContent = text;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });

    const address = lang === 'en' ? config.addressEn || config.address : config.address;
    document.querySelectorAll('[data-address]').forEach((el) => {
      if (address) el.textContent = address;
    });

    const sundayClosed = lang === 'en' ? 'Closed' : (config.workingHours?.sunday || 'Затворено');
    document.querySelectorAll('[data-config-hours="sunday"]').forEach((el) => {
      el.textContent = sundayClosed;
    });

    document.title = t('meta.title');
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.content = t('meta.description');

    document.querySelectorAll('.lang-switch__btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
      btn.setAttribute('aria-pressed', btn.dataset.lang === lang ? 'true' : 'false');
    });

    updateWhatsAppLinks();
  }

  function initLanguage() {
    document.querySelectorAll('.lang-switch__btn').forEach((btn) => {
      btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
    });
    applyLanguage(currentLang);
  }

  function updateWhatsAppLinks() {
    const msg = encodeURIComponent(t('wa.defaultMsg'));
    const waBtn = document.getElementById('whatsapp-btn');
    if (waBtn && config.phoneRaw) {
      waBtn.href = `https://wa.me/${config.phoneRaw}?text=${msg}`;
    }
  }

  function initConfig() {
    document.querySelectorAll('[data-config]').forEach((el) => {
      const key = el.dataset.config;
      const keys = key.split('.');
      let val = config;
      for (const k of keys) {
        val = val?.[k];
      }
      if (val !== undefined && val !== '') {
        if (el.tagName === 'A' && key.includes('url')) {
          el.href = val;
        } else if (el.tagName === 'A' && key === 'phone') {
          el.href = `tel:${config.phoneRaw}`;
          el.textContent = val;
        } else {
          el.textContent = val;
        }
      }
    });

    const mapsLinks = document.querySelectorAll('[data-maps]');
    mapsLinks.forEach((el) => {
      if (config.mapsUrl) el.href = config.mapsUrl;
    });

    const igLinks = document.querySelectorAll('[data-ig]');
    igLinks.forEach((el) => {
      if (config.instagram?.url) el.href = config.instagram.url;
    });

    const igFollow = document.getElementById('instagram-follow');
    if (igFollow && config.instagram?.url) {
      igFollow.href = config.instagram.url;
    }

    const igOpenBtn = document.getElementById('ig-open-btn');
    if (igOpenBtn && config.instagram?.url) {
      igOpenBtn.href = config.instagram.url;
    }

    const mapsEmbed = document.getElementById('maps-embed');
    if (mapsEmbed && config.mapsEmbed) {
      mapsEmbed.src = config.mapsEmbed;
    }

    document.querySelectorAll('[data-address]').forEach((el) => {
      if (config.address) el.textContent = config.address;
    });
  }

  function initHeader() {
    const header = document.getElementById('header');
    if (!header) return;

    const onScroll = () => {
      const scrolled = window.scrollY > 60;
      header.classList.toggle('scrolled', scrolled);
      header.classList.toggle('header--hero', !scrolled);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initMobileMenu() {
    const toggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('drawer');
    const overlay = document.getElementById('nav-overlay');
    if (!toggle || !drawer) return;

    const closeMenu = () => {
      toggle.classList.remove('active');
      drawer.classList.remove('open');
      overlay?.classList.remove('active');
      document.body.classList.remove('menu-open');
      toggle.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
    };

    const openMenu = () => {
      toggle.classList.add('active');
      drawer.classList.add('open');
      overlay?.classList.add('active');
      document.body.classList.add('menu-open');
      toggle.setAttribute('aria-expanded', 'true');
      drawer.setAttribute('aria-hidden', 'false');
    };

    toggle.addEventListener('click', () => {
      if (drawer.classList.contains('open')) closeMenu();
      else openMenu();
    });

    overlay?.addEventListener('click', closeMenu);
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) closeMenu();
    });
  }

  function initReveal() {
    const reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    reveals.forEach((el) => observer.observe(el));
  }

  function initBookingForm() {
    const form = document.getElementById('booking-form');
    const success = document.getElementById('form-success');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const data = new FormData(form);
      const name = data.get('name')?.trim();
      const phone = data.get('phone')?.trim();
      const service = data.get('service');
      const date = data.get('date');
      const time = data.get('time');
      const message = data.get('message')?.trim();

      if (!name || !phone || !service || !date || !time) {
        alert(t('booking.alertRequired'));
        return;
      }

      const text = [
        t('booking.waSubject'),
        '',
        `${t('booking.waName')} ${name}`,
        `${t('booking.waPhone')} ${phone}`,
        `${t('booking.waService')} ${service}`,
        `${t('booking.waDate')} ${date}`,
        `${t('booking.waTime')} ${time}`,
        message ? `${t('booking.waNotes')} ${message}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      window.open(`https://wa.me/${config.phoneRaw}?text=${encodeURIComponent(text)}`, '_blank');

      form.style.display = 'none';
      success?.classList.add('show');

      setTimeout(() => {
        form.reset();
        form.style.display = '';
        success?.classList.remove('show');
      }, 5000);
    });

    const dateInput = form.querySelector('[name="date"]');
    if (dateInput) {
      dateInput.min = new Date().toISOString().split('T')[0];
    }
  }

  function initInstagram() {
    const frame = document.getElementById('ig-live-frame');
    const feed = document.getElementById('instagram-feed');
    if (!frame || !config.instagram) return;

    const { beholdWidgetId, lightWidgetUrl, snapWidgetUrl, postUrls, url, handle } = config.instagram;

    if (beholdWidgetId) {
      frame.innerHTML = `<div class="ig-live__behold" data-behold-id="${beholdWidgetId}"></div>`;
      if (!document.querySelector('script[src*="behold.so"]')) {
        const script = document.createElement('script');
        script.src = 'https://w.behold.so/widget.js';
        script.async = true;
        document.body.appendChild(script);
      }
      if (feed) feed.remove();
      return;
    }

    if (lightWidgetUrl) {
      frame.innerHTML = `<iframe src="${lightWidgetUrl}" class="ig-live__iframe" title="Instagram @${handle}" loading="lazy" allowtransparency="true" scrolling="no"></iframe>`;
      if (feed) feed.remove();
      return;
    }

    if (snapWidgetUrl) {
      frame.innerHTML = `<iframe src="${snapWidgetUrl}" class="ig-live__iframe" title="Instagram @${handle}" loading="lazy" allowtransparency="true" scrolling="no"></iframe>`;
      if (feed) feed.remove();
      return;
    }

    frame.innerHTML = `<iframe src="${url}embed" class="ig-live__iframe" title="Instagram @${handle}" loading="lazy" allowtransparency="true" scrolling="yes"></iframe>`;

    const validPosts = (postUrls || []).filter((u) => u && !u.includes('EXAMPLE'));
    if (feed && validPosts.length > 0) {
      feed.innerHTML = validPosts
        .map(
          (postUrl) => `
        <blockquote class="instagram-media" data-instgrm-permalink="${postUrl}" data-instgrm-version="14"
          style="background:#FFF;border:0;border-radius:12px;margin:0;max-width:100%;min-width:280px;padding:0;width:100%;">
        </blockquote>`
        )
        .join('');

      if (!document.querySelector('script[src*="instagram.com/embed"]')) {
        const script = document.createElement('script');
        script.src = 'https://www.instagram.com/embed.js';
        script.async = true;
        document.body.appendChild(script);
      } else if (window.instgrm) {
        window.instgrm.Embeds.process();
      }
    } else if (feed) {
      feed.remove();
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initLanguage();
    initConfig();
    initHeader();
    initMobileMenu();
    initReveal();
    initBookingForm();
    initInstagram();
  });

  window.drmilanI18n = { t, applyLanguage };
})();
