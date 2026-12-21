/* AnamneSelf — Rule Engine, Precise Form Reader & Dashboard Sync */
(function () {
  // ---------- 1. Sprite Ikon ----------
  var P = {
    home: '<path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
    clipboard: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a7 7 0 0 1 4 6"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17.5h.01"/>',
    check: '<path d="m5 12 5 5L20 7"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    back: '<path d="M19 12H5m6-6-6 6 6 6"/>',
    activity: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    printer: '<path d="M6 9V3h12v6M6 18H4a1 1 0 0 1-1-1v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1h-2"/><rect x="6" y="14" width="12" height="7"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
    stetho: '<path d="M6 3v6a4 4 0 0 0 8 0V3"/><path d="M10 13v2a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="11" r="2"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
    flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7M12 17h.01"/>'
  };
  var s = '<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">';
  Object.keys(P).forEach(function (k) { s += '<symbol id="i-' + k + '" viewBox="0 0 24 24">' + P[k] + '</symbol>'; });
  s += '</svg>';
  document.body.insertAdjacentHTML('afterbegin', s);

  // ---------- 2. Login Redirect ----------
  var login = document.querySelector('[data-login]');
  if (login) {
    login.addEventListener('submit', function (e) {
      e.preventDefault();
      var roleEl = login.querySelector('input[name="role"]:checked');
      var role = roleEl ? roleEl.value : 'pasien';
      window.location.href = role === 'dokter' ? 'dokter-dashboard.html' : 'pasien-dashboard.html';
    });
    var hint = document.getElementById('role-hint');
    login.querySelectorAll('input[name="role"]').forEach(function (r) {
      r.addEventListener('change', function () {
        if (hint) {
          hint.textContent = r.value === 'dokter'
            ? 'Akses untuk dokter umum dan pengelola klinik/FKTP.'
            : 'Akses untuk pasien yang akan berkunjung ke klinik.';
        }
      });
    });
  }

  // ---------- 3. Helper Pembaca Input Form & Kode Matriks ----------
  function getRadioData(name, defLabel, defCode) {
    var el = document.querySelector('input[name="' + name + '"]:checked');
    if (!el) return { text: defLabel || '-', code: defCode || '-' };
    var lbl = el.closest('label');
    var txt = lbl ? lbl.textContent.replace('✓', '').trim() : el.value;
    var code = el.getAttribute('data-code') || el.value;
    return { text: txt, code: code };
  }

  function getCheckedDataArray(name) {
    var els = document.querySelectorAll('input[name="' + name + '"]:checked');
    var texts = [];
    var codes = [];
    Array.prototype.forEach.call(els, function (el) {
      var lbl = el.closest('label');
      var txt = lbl ? lbl.textContent.replace('✓', '').trim() : el.value;
      var code = el.getAttribute('data-code') || el.value;
      texts.push(txt);
      if (code && code !== 'NONE') codes.push(code);
    });
    return { texts: texts, codes: codes };
  }

  // ---------- 4. Wizard Self-Anamnesis Multi-Keluhan (anamnesis.html) ----------
  var wiz = document.querySelector('[data-wizard]');
  if (wiz) {
    var stepsContainer = document.getElementById('module-steps-container');
    var stepperEl = document.getElementById('wizard-stepper');
    var meta = document.getElementById('step-meta');
    var wizTitle = document.getElementById('wizard-title');
    var reviewStep = document.getElementById('step-review');
    var sakitKepalaHtml = stepsContainer ? stepsContainer.innerHTML : '';

    var sakitKepalaTitles = [
      'Keluhan Utama & Screening Red Flag',
      'Karakteristik Sakit Kepala',
      'Faktor Pemicu & Pemberberat',
      'Keluhan Penyerta Lainnya',
      'Riwayat Medis & Keluarga',
      'Kebiasaan & Gaya Hidup',
      'Tinjau Jawaban Anda'
    ];

    var currentModuleId = 'sakit_kepala';
    var steps = [];
    var bars = [];
    var stepTitles = [];
    var cur = 0;

    function renderDynamicModuleSteps(modId) {
      var mod = (typeof CLINICAL_MODULES !== 'undefined') ? CLINICAL_MODULES[modId] : null;
      if (!mod || !mod.steps || !stepsContainer) return;

      var html = mod.steps.map(function (st, sIdx) {
        var isFirst = sIdx === 0;
        var isLastModuleStep = sIdx === mod.steps.length - 1;
        var qHtml = st.questions.map(function (q) {
          var condAttr = q.showIfCode ? ' data-show-if="' + q.showIfCode + '" style="display:none;"' : '';
          var mutexAttr = q.mutexPairs ? ' data-mutex=\'' + JSON.stringify(q.mutexPairs) + '\'' : '';
          var sensitiveBadge = q.isSensitive
            ? '<div class="alert alert-info mb-1" style="padding:.6rem .85rem;"><svg class="ic ic-sm"><use href="#i-shield"/></svg><p class="xs">' + (q.hint || 'Opsional & hanya terlihat oleh dokter.') + '</p></div>'
            : '';

          var innerHtml = '';
          if (q.groups && q.groups.length) {
            innerHtml += q.groups.map(function (grp) {
              return '<div class="organ-title">' + grp.title + '</div><div class="chips">' +
                grp.options.map(function (opt) {
                  return '<label class="chip"><input type="' + q.type + '" name="' + q.name + '" data-code="' + opt.code + '" value="' + opt.code + '"' + (opt.exclusive ? ' data-exclusive="true"' : '') + '><span>' + opt.text + '</span></label>';
                }).join('') +
              '</div>';
            }).join('');
          }
          if (q.options && q.options.length) {
            innerHtml += '<div class="chips"' + (q.groups ? ' style="margin-top:1rem;"' : '') + '>' +
              q.options.map(function (opt) {
                return '<label class="chip"><input type="' + q.type + '" name="' + q.name + '" data-code="' + opt.code + '" value="' + opt.code + '"' + (opt.exclusive ? ' data-exclusive="true"' : '') + '><span>' + opt.text + '</span></label>';
              }).join('') +
            '</div>';
          }

          return '<div class="q" data-q-id="' + q.id + '"' + condAttr + mutexAttr + '>' +
            '<span class="label">' + q.label + '</span>' +
            sensitiveBadge +
            innerHtml +
          '</div>';
        }).join('');

        var navActions = isFirst
          ? '<a href="pasien-dashboard.html" class="btn btn-outline">Batal</a><button type="button" class="btn btn-primary" data-next>Lanjut <svg class="ic"><use href="#i-arrow"/></svg></button>'
          : '<button type="button" class="btn btn-outline" data-prev><svg class="ic"><use href="#i-back"/></svg>Kembali</button><button type="button" class="btn btn-primary" data-next>' + (isLastModuleStep ? 'Tinjau jawaban' : 'Lanjut') + ' <svg class="ic"><use href="#i-arrow"/></svg></button>';

        return '<section class="step card' + (isFirst ? ' active' : '') + '" data-step="' + (sIdx + 1) + '">' +
          '<div class="card-head"><h2><svg class="ic"><use href="#i-stetho"/></svg>' + st.title + '</h2></div>' +
          qHtml +
          '<div class="wizard-actions">' + navActions + '</div>' +
        '</section>';
      }).join('');

      stepsContainer.innerHTML = html;
    }

    function setupModule(modId) {
      currentModuleId = modId;
      var mod = (typeof CLINICAL_MODULES !== 'undefined') ? CLINICAL_MODULES[modId] : null;
      if (wizTitle && mod) {
        wizTitle.textContent = 'Self-Anamnesis: ' + mod.label;
      }

      if (modId === 'sakit_kepala') {
        if (stepsContainer) stepsContainer.innerHTML = sakitKepalaHtml;
        stepTitles = sakitKepalaTitles.slice();
      } else if (mod && mod.steps) {
        renderDynamicModuleSteps(modId);
        stepTitles = mod.steps.map(function (s) { return s.title; }).concat(['Tinjau Jawaban Anda']);
      }

      steps = Array.prototype.slice.call(wiz.querySelectorAll('.step'));
      if (stepperEl) {
        stepperEl.innerHTML = steps.map(function (_, idx) {
          return '<div class="s' + (idx === 0 ? ' active' : '') + '"></div>';
        }).join('');
        bars = Array.prototype.slice.call(stepperEl.querySelectorAll('.s'));
      }
      show(0);
    }

    function updateConditionalQuestions() {
      var condEls = wiz.querySelectorAll('[data-show-if]');
      condEls.forEach(function (el) {
        var reqCode = el.getAttribute('data-show-if');
        var trigger = wiz.querySelector('input[data-code="' + reqCode + '"]:checked');
        if (trigger) {
          el.style.display = '';
        } else {
          el.style.display = 'none';
          el.querySelectorAll('input:checked').forEach(function (inp) { inp.checked = false; });
        }
      });
    }

    function show(i) {
      cur = Math.max(0, Math.min(steps.length - 1, i));
      steps.forEach(function (el, k) { el.classList.toggle('active', k === cur); });
      bars.forEach(function (b, k) { b.className = 's' + (k < cur ? ' done' : k === cur ? ' cur' : ''); });
      if (meta) {
        meta.innerHTML = '<span>Langkah ' + (cur + 1) + ' dari ' + steps.length + '</span> · <b>' + (stepTitles[cur] || '') + '</b>';
      }
      if (cur === steps.length - 1) buildReview();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    wiz.querySelectorAll('input[name="modul_keluhan"]').forEach(function (r) {
      r.addEventListener('change', function () {
        if (r.checked) setupModule(r.value);
      });
    });

    wiz.addEventListener('click', function (e) {
      var n = e.target.closest('[data-next]'), p = e.target.closest('[data-prev]');
      
      if (n) {
        if (currentModuleId === 'sakit_kepala') {
          if (cur === 0) {
            var traumaInput = wiz.querySelector('input[name="cedera_kepala"]:checked');
            var isTrauma = traumaInput && (traumaInput.getAttribute('data-code') === 'ONS06' || traumaInput.value === 'ONS06');
            var redFlagChecked = wiz.querySelectorAll('input[name="red_flag"]:checked');
            var hasRedFlag = Array.prototype.some.call(redFlagChecked, function (el) {
              var code = el.getAttribute('data-code');
              return code === 'RF01' || code === 'RF02';
            });
            if (isTrauma || hasRedFlag) {
              localStorage.setItem('anamneself_data', JSON.stringify(kumpulkanDataPasien()));
              window.location.href = 'redflag-warning.html';
              return;
            }
          }
          if (cur === 1) {
            var intInput = wiz.querySelector('input[name="intensitas"]:checked');
            if (intInput && intInput.getAttribute('data-code') === 'INT04') {
              localStorage.setItem('anamneself_data', JSON.stringify(kumpulkanDataPasien()));
              window.location.href = 'redflag-warning.html';
              return;
            }
          }
          if (cur === 3) {
            var pen01 = wiz.querySelector('input[name="penyerta"][data-code="PEN01"]:checked');
            var pen29 = wiz.querySelector('input[name="penyerta"][data-code="PEN29"]:checked');
            if (pen01 && pen29) {
              localStorage.setItem('anamneself_data', JSON.stringify(kumpulkanDataPasien()));
              window.location.href = 'redflag-warning.html';
              return;
            }
          }
        } else {
          // Modul Batuk & Diare: cek red flag di Langkah 1 (cur === 0)
          if (cur === 0) {
            var activeStep = steps[0];
            var rfChecked = activeStep ? activeStep.querySelectorAll('input[type="checkbox"]:checked') : [];
            var hasRf = Array.prototype.some.call(rfChecked, function (el) {
              var code = el.getAttribute('data-code');
              return code && code.indexOf('RF') === 0;
            });
            if (hasRf) {
              localStorage.setItem('anamneself_data', JSON.stringify(kumpulkanDataPasien()));
              window.location.href = 'redflag-warning.html';
              return;
            }
          }
        }

        show(cur + 1);
      }
      
      if (p) show(cur - 1);
    });

    // Logika Eksklusif, Mutual Exclusive, & Kondisional
    wiz.addEventListener('change', function (e) {
      var target = e.target;
      if (target.name === 'modul_keluhan') return;

      if (target.type === 'checkbox') {
        var groupName = target.name;
        var code = target.getAttribute('data-code');
        var isExclusive = target.getAttribute('data-exclusive') === 'true' || code === 'NONE' || code === 'PRE12';

        if (isExclusive) {
          if (target.checked) {
            wiz.querySelectorAll('input[name="' + groupName + '"]').forEach(function (el) {
              if (el !== target) el.checked = false;
            });
          }
        } else if (target.checked) {
          wiz.querySelectorAll('input[name="' + groupName + '"][data-exclusive="true"], input[name="' + groupName + '"][data-code="NONE"], input[name="' + groupName + '"][data-code="PRE12"]').forEach(function (el) {
            el.checked = false;
          });
        }

        if (code === 'KEB03' && target.checked) {
          var keb04 = wiz.querySelector('input[name="kebiasaan"][data-code="KEB04"]');
          if (keb04) keb04.checked = false;
        } else if (code === 'KEB04' && target.checked) {
          var keb03 = wiz.querySelector('input[name="kebiasaan"][data-code="KEB03"]');
          if (keb03) keb03.checked = false;
        }

        // Cek mutexPairs pada pertanyaan dinamis (mis. BAB01 vs BAB02)
        var qParent = target.closest('[data-mutex]');
        if (qParent && target.checked) {
          try {
            var pairs = JSON.parse(qParent.getAttribute('data-mutex'));
            pairs.forEach(function (pair) {
              if (pair.indexOf(code) !== -1) {
                pair.forEach(function (otherCode) {
                  if (otherCode !== code) {
                    var otherEl = qParent.querySelector('input[data-code="' + otherCode + '"]');
                    if (otherEl) otherEl.checked = false;
                  }
                });
              }
            });
          } catch (err) {}
        }
      }

      updateConditionalQuestions();
    });

    function kumpulkanDataPasien() {
      if (currentModuleId === 'sakit_kepala') {
        var cedera = getRadioData('cedera_kepala', 'Tidak', 'NONE');
        var redFlag = getCheckedDataArray('red_flag');
        var lokasi = getCheckedDataArray('lokasi');
        var sensasi = getCheckedDataArray('sensasi');
        var intensitas = getRadioData('intensitas', 'Sedang', 'INT02');
        var onset = getRadioData('onset', 'Pelan-pelan bertambah berat', 'ONS02');
        var frekuensi = getRadioData('frekuensi', 'Kadang-kadang, kurang dari 15 hari per bulan', 'FRE02');
        var durasi = getRadioData('durasi', '4 sampai 72 jam', 'DUR03');
        var pemicu = getCheckedDataArray('pemicu');
        var penyerta = getCheckedDataArray('penyerta');
        var rpd = getCheckedDataArray('rpd');
        var rpk = getCheckedDataArray('rpk');
        var kebiasaan = getCheckedDataArray('kebiasaan');

        var allCodes = [].concat(
          cedera.code !== 'NONE' ? [cedera.code] : [],
          redFlag.codes, lokasi.codes, sensasi.codes,
          intensitas.code !== 'NONE' ? [intensitas.code] : [],
          onset.code !== 'NONE' ? [onset.code] : [],
          frekuensi.code !== 'NONE' ? [frekuensi.code] : [],
          durasi.code !== 'NONE' ? [durasi.code] : [],
          pemicu.codes, penyerta.codes, rpd.codes, rpk.codes, kebiasaan.codes
        );

        var isRF03 = penyerta.codes.indexOf('PEN01') !== -1 && penyerta.codes.indexOf('PEN29') !== -1;
        if (isRF03 && allCodes.indexOf('RF03') === -1) allCodes.push('RF03');

        var isTraumaGate = cedera.code === 'ONS06' || rpd.codes.indexOf('RPD07') !== -1;
        var isRedFlagEmergency = redFlag.codes.length > 0 || intensitas.code === 'INT04' || isRF03;

        return {
          moduleId: 'sakit_kepala',
          organ: 'Sistem Saraf',
          keluhanUtama: 'Sakit kepala',
          cederaKepala: cedera.text,
          redFlagGejala: redFlag.texts.length ? redFlag.texts.join('; ') : 'Tidak ada',
          lokasi: lokasi.texts.length ? lokasi.texts.join(', ') : 'Belum dipilih',
          sensasi: sensasi.texts.length ? sensasi.texts.join(', ') : 'Belum dipilih',
          intensitas: intensitas.text,
          onset: onset.text,
          frekuensi: frekuensi.text,
          durasi: durasi.text,
          pemicu: pemicu.texts.length ? pemicu.texts.join(', ') : 'Tidak ada pemicu yang jelas',
          keluhanPenyerta: penyerta.texts.length ? penyerta.texts.join(', ') : 'Tidak ada keluhan lain',
          penyakitDahulu: rpd.texts.length ? rpd.texts.join(', ') : 'Tidak ada riwayat',
          riwayatKeluarga: rpk.texts.length ? rpk.texts.join(', ') : 'Tidak ada',
          kebiasaan: kebiasaan.texts.length ? kebiasaan.texts.join(', ') : 'Tidak ada',
          codes: allCodes,
          isTraumaGate: isTraumaGate,
          isRedFlagEmergency: isRedFlagEmergency
        };
      }

      // Modul Batuk atau Diare
      var mod = CLINICAL_MODULES[currentModuleId];
      var modCodes = [];
      var summaryPairs = [];
      var sensitiveAnswers = [];
      var rfTexts = [];

      mod.steps.forEach(function (st) {
        st.questions.forEach(function (q) {
          var qEl = wiz.querySelector('[data-q-id="' + q.id + '"]');
          if (qEl && qEl.style.display === 'none') return;

          if (q.type === 'radio') {
            var res = getRadioData(q.name, 'Belum dipilih', 'NONE');
            if (res.code && res.code !== 'NONE') modCodes.push(res.code);
            summaryPairs.push({ label: q.label.replace(/<[^>]+>/g, '').replace(/^\d+\.\s*/, '').replace(/:$/, ''), value: res.text });
          } else {
            var arr = getCheckedDataArray(q.name);
            arr.codes.forEach(function (c) {
              if (modCodes.indexOf(c) === -1) modCodes.push(c);
            });
            var valText = arr.texts.length ? arr.texts.join(', ') : 'Tidak ada';
            if (q.isSensitive) {
              if (arr.codes.length > 0) sensitiveAnswers.push({ label: q.label.replace(/^\d+\.\s*/, ''), value: valText });
            } else {
              if (q.redFlagCodes) rfTexts = arr.texts;
              summaryPairs.push({ label: q.label.replace(/<[^>]+>/g, '').replace(/^\d+\.\s*/, '').replace(/:$/, ''), value: valText });
            }
          }
        });
      });

      var hasRf = modCodes.some(function (c) { return c.indexOf('RF') === 0; });

      return {
        moduleId: currentModuleId,
        organ: mod.organ,
        keluhanUtama: mod.label,
        redFlagGejala: rfTexts.length ? rfTexts.join('; ') : 'Tidak ada',
        summaryPairs: summaryPairs,
        sensitiveAnswers: sensitiveAnswers,
        codes: modCodes,
        isTraumaGate: false,
        isRedFlagEmergency: hasRf
      };
    }

    function buildReview() {
      var out = document.getElementById('review');
      if (!out) return;
      var d = kumpulkanDataPasien();
      var rows;
      if (d.moduleId === 'sakit_kepala') {
        rows = [
          ['Keluhan Utama', d.keluhanUtama],
          ['Riwayat Benturan / Trauma', d.cederaKepala],
          ['Tanda Bahaya (Red Flag)', d.redFlagGejala],
          ['Lokasi Sakit Kepala', d.lokasi],
          ['Sensasi Nyeri', d.sensasi],
          ['Tingkat Keparahan', d.intensitas],
          ['Onset Sakit Kepala', d.onset],
          ['Frekuensi Serangan', d.frekuensi],
          ['Durasi Serangan', d.durasi],
          ['Faktor Pemicu', d.pemicu],
          ['Keluhan Penyerta Lainnya', d.keluhanPenyerta],
          ['Riwayat Penyakit Dahulu', d.penyakitDahulu],
          ['Riwayat Keluarga / Sekitar', d.riwayatKeluarga],
          ['Kebiasaan Sehari-hari', d.kebiasaan]
        ];
      } else {
        rows = [['Keluhan Utama', d.keluhanUtama]].concat(
          (d.summaryPairs || []).map(function (p) { return [p.label, p.value]; })
        );
        if (d.sensitiveAnswers && d.sensitiveAnswers.length) {
          rows.push(['Riwayat Sensitif (Opsional)', 'Tercatat (hanya ditampilkan kepada dokter pemeriksa)']);
        }
      }
      out.innerHTML = rows.map(function (r) {
        return '<div class="review-item"><b>' + r[0] + '</b><span>' + (r[1] || '-').replace(/</g, '&lt;') + '</span></div>';
      }).join('');
    }

    var btnKirim = reviewStep ? reviewStep.querySelector('.btn-primary') : null;
    if (btnKirim) {
      btnKirim.addEventListener('click', function () {
        var dataPasien = kumpulkanDataPasien();
        localStorage.setItem('anamneself_data', JSON.stringify(dataPasien));
      });
    }

    setupModule('sakit_kepala');
  }

  // ---------- 5. SINKRONISASI DASHBOARD DOKTER (dokter-dashboard.html) ----------
  if (window.location.pathname.indexOf('dokter-dashboard.html') !== -1) {
    var rawDash = localStorage.getItem('anamneself_data');
    if (rawDash) {
      var dDash = JSON.parse(rawDash);
      
      var elKeluhan = document.getElementById('dash-keluhan');
      if (elKeluhan) {
        var ringkas = dDash.keluhanUtama || 'Sakit kepala';
        if (dDash.lokasi && dDash.lokasi !== 'Belum dipilih') {
          ringkas += ' (' + dDash.lokasi.split(',')[0].trim() + ')';
        }
        elKeluhan.textContent = ringkas;
      }

      var elOrgan = document.getElementById('dash-organ');
      if (elOrgan) {
        elOrgan.textContent = dDash.organ || 'Sistem Saraf';
      }

      var elPrioritas = document.getElementById('dash-prioritas');
      if (elPrioritas) {
        elPrioritas.innerHTML = (dDash.isRedFlagEmergency || dDash.isTraumaGate)
          ? '<span class="badge badge-danger">Red flag / Gawat</span>'
          : '<span class="badge badge-neutral">Rutin</span>';
      }
    }
  }

  // ---------- 6. SINKRONISASI RINGKASAN ANAMNESIS (ringkasan.html) ----------
  var currentEvaluatedDx = []; // Menyimpan list diagnosis untuk interaktivitas pemilihan

  if (window.location.pathname.indexOf('ringkasan.html') !== -1) {
    var raw = localStorage.getItem('anamneself_data');
    var d = raw ? JSON.parse(raw) : {
      keluhanUtama: "Sakit kepala",
      cederaKepala: "Tidak",
      redFlagGejala: "Tidak ada",
      lokasi: "Belakang kepala sampai tengkuk",
      sensasi: "Nyeri kepala terasa berat, pegal, kencang, atau seperti diikat",
      intensitas: "Sedang",
      onset: "Pelan-pelan bertambah berat",
      frekuensi: "Kadang-kadang, kurang dari 15 hari per bulan",
      durasi: "4 sampai 72 jam",
      pemicu: "Stres, cemas, atau konflik dalam hidup",
      keluhanPenyerta: "Lemas, lesu, atau mudah lelah",
      penyakitDahulu: "Tidak ada riwayat",
      riwayatKeluarga: "Tidak ada",
      kebiasaan: "Makan tidak teratur, sering telat, atau porsi kurang",
      codes: ["LOK05", "KUA01", "INT02", "ONS02", "FRE02", "DUR03", "PRE06", "PEN19", "KEB01"],
      isTraumaGate: false,
      isRedFlagEmergency: false
    };

    var ku = document.getElementById('dt-keluhan-utama');
    var kl = document.getElementById('dt-keluhan-lain');
    if (ku) ku.innerHTML = '<span class="badge badge-danger">' + (d.keluhanUtama || 'Sakit kepala') + '</span>';

    var modId = d.moduleId || 'sakit_kepala';
    var activeModule = (typeof CLINICAL_MODULES !== 'undefined' && CLINICAL_MODULES[modId]) ? CLINICAL_MODULES[modId] : null;
    var activeKb = activeModule && activeModule.kb ? activeModule.kb : (typeof KNOWLEDGE_BASE_SAKIT_KEPALA !== 'undefined' ? KNOWLEDGE_BASE_SAKIT_KEPALA : null);
    var activeKamus = activeModule && activeModule.kamus ? activeModule.kamus : (typeof KAMUS_GEJALA !== 'undefined' ? KAMUS_GEJALA : {});

    var dynamicSummaryWrap = document.getElementById('dynamic-summary-wrap');
    var sakitKepalaSummaryWrap = document.getElementById('sakit-kepala-summary-wrap');

    if (modId === 'sakit_kepala' && !d.summaryPairs) {
      if (sakitKepalaSummaryWrap) sakitKepalaSummaryWrap.style.display = '';
      if (dynamicSummaryWrap) dynamicSummaryWrap.style.display = 'none';
      if (kl) kl.innerHTML = '<span class="badge badge-neutral">' + (d.keluhanPenyerta || 'Tidak ada') + '</span>';

      var rps = document.getElementById('dt-rps');
      if (rps) {
        rps.innerHTML = 
          '<dt>Lokasi keluhan</dt><dd>' + d.lokasi + '</dd>' +
          '<dt>Sensasi dirasakan</dt><dd>' + d.sensasi + '</dd>' +
          '<dt>Tingkat keparahan</dt><dd>' + d.intensitas + '</dd>' +
          '<dt>Cara onset muncul</dt><dd>' + d.onset + '</dd>' +
          '<dt>Frekuensi</dt><dd>' + d.frekuensi + '</dd>' +
          '<dt>Durasi serangan</dt><dd>' + d.durasi + '</dd>' +
          '<dt>Faktor pencetus / pemicu</dt><dd>' + d.pemicu + '</dd>';
      }

      var rpd = document.getElementById('dt-rpd');
      if (rpd) {
        rpd.innerHTML = 
          '<dt>Riwayat benturan kepala</dt><dd><span class="' + ((d.cederaKepala || '').indexOf('Ya') !== -1 ? 'badge badge-danger' : '') + '">' + d.cederaKepala + '</span></dd>' +
          '<dt>Screening Red Flag</dt><dd><span class="' + ((d.redFlagGejala || '').indexOf('Tidak ada') === -1 ? 'badge badge-danger' : '') + '">' + d.redFlagGejala + '</span></dd>' +
          '<dt>Riwayat penyakit dahulu</dt><dd>' + d.penyakitDahulu + '</dd>';
      }

      var rpk = document.getElementById('dt-rpk');
      if (rpk) rpk.innerHTML = '<dt>Riwayat penyakit keluarga/sekitar</dt><dd>' + d.riwayatKeluarga + '</dd>';

      var sosial = document.getElementById('dt-sosial');
      if (sosial) sosial.innerHTML = '<dt>Kebiasaan & gaya hidup</dt><dd>' + d.kebiasaan + '</dd>';
    } else {
      if (sakitKepalaSummaryWrap) sakitKepalaSummaryWrap.style.display = 'none';
      if (dynamicSummaryWrap) {
        dynamicSummaryWrap.style.display = '';
        var kvHtml = (d.summaryPairs || []).map(function (p) {
          return '<dt>' + p.label + '</dt><dd>' + p.value + '</dd>';
        }).join('');
        if (d.sensitiveAnswers && d.sensitiveAnswers.length) {
          kvHtml += d.sensitiveAnswers.map(function (s) {
            return '<dt><span class="badge badge-warn">Privat (Dokter)</span> ' + s.label + '</dt><dd><b>' + s.value + '</b></dd>';
          }).join('');
        }
        var dynKv = document.getElementById('dt-dynamic-kv');
        if (dynKv) dynKv.innerHTML = kvHtml || '<dt>Status</dt><dd>Data anamnesis belum lengkap.</dd>';
      }
      var klWrap = document.getElementById('keluhan-lain-wrap');
      if (klWrap) klWrap.style.display = 'none';
    }

    // Evaluasi CDSS Alert & Rekomendasi Diagnosis Banding
    if (activeKb) {
      var rf = activeKb.evaluasiRedFlag(d);
      var cdssAlert = document.getElementById('res-cds-alert');
      var headBadge = document.getElementById('head-triase-badge');

      if (headBadge) {
        headBadge.className = 'badge ' + (rf.isRedFlag ? 'badge-danger' : 'badge-neutral');
        headBadge.innerHTML = '<svg class="ic ic-sm"><use href="' + (rf.isRedFlag ? '#i-alert' : '#i-shield') + '"/></svg>' + rf.badge;
      }

      if (cdssAlert) {
        cdssAlert.style.borderColor = rf.isRedFlag ? 'var(--danger-line)' : 'var(--teal)';
        cdssAlert.innerHTML = 
          '<div class="sec-title" style="color:' + (rf.isRedFlag ? 'var(--danger)' : 'var(--teal)') + '">' +
          '<svg class="ic ic-sm"><use href="' + (rf.isRedFlag ? '#i-alert' : '#i-shield') + '"/></svg>' + rf.title + '</div>' +
          '<p class="small">' + rf.desc + '</p>';
      }

      var dxContainer = document.getElementById('res-cds-dx-list');
      if (dxContainer) {
        var dxList = activeKb.daftarDiagnosis;
        var activeCodes = d.codes || [];
        var MIN_INTI = 1;
        var MIN_PENDUKUNG = 1;

        var evaluatedDx = dxList.map(function (item) {
          var intiCount = 0;
          var pendukungCount = 0;
          var risikoCount = 0;
          var matchedCodes = [];
          var weights = item.weights || {};

          Object.keys(weights).forEach(function (code) {
            if (activeCodes.indexOf(code) !== -1) {
              var tingkat = weights[code];
              if (tingkat === 3) intiCount++;
              else if (tingkat === 2) pendukungCount++;
              else if (tingkat === 1) risikoCount++;
              matchedCodes.push(code);
            }
          });

          var passRequired = true;
          if (item.requiredCodes && item.requiredCodes.length) {
            passRequired = item.requiredCodes.some(function (rc) {
              return activeCodes.indexOf(rc) !== -1;
            });
          } else if (item.requiredCode && activeCodes.indexOf(item.requiredCode) === -1) {
            passRequired = false;
          }

          var status = '-';
          if (item.isExclusion) {
            if (intiCount + pendukungCount + risikoCount >= 3) {
              status = 'Pertimbangan';
            }
          } else if (passRequired) {
            if (intiCount >= MIN_INTI && pendukungCount >= MIN_PENDUKUNG) {
              status = 'MUNCUL';
            } else if (intiCount >= 1) {
              status = 'Pertimbangan';
            }
          }

          var totalCriteria = Object.keys(weights).length;
          var pct = totalCriteria > 0 ? Math.min(100, Math.round((matchedCodes.length / Math.min(totalCriteria, 8)) * 100)) : 0;

          var matchedLabels = matchedCodes.map(function (c) {
            var label = activeKamus[c] ? activeKamus[c] : c;
            var w = weights[c];
            var tag = w === 3 ? 'Inti (I)' : w === 2 ? 'Pendukung (P)' : 'Risiko (R)';
            return { label: label, tag: tag, weight: w };
          }).sort(function (a, b) {
            return b.weight - a.weight;
          });

          var sortKey = intiCount * 10000 + pendukungCount * 100 + risikoCount;

          return {
            id: item.id,
            name: item.name,
            icd: item.icd,
            skdi: item.skdi,
            notIn144: !!item.notIn144,
            needsReferralNote: !!item.needsReferralNote,
            intiCount: intiCount,
            pendukungCount: pendukungCount,
            risikoCount: risikoCount,
            sortKey: sortKey,
            status: status,
            isExclusion: !!item.isExclusion,
            passRequired: passRequired,
            percent: pct,
            matchedCodes: matchedCodes,
            matchedLabels: matchedLabels,
            pxFisik: item.pxFisik,
            pxPenunjang: item.pxPenunjang
          };
        }).sort(function (a, b) {
          if (a.status !== b.status) {
            if (a.status === 'MUNCUL') return -1;
            if (b.status === 'MUNCUL') return 1;
          }
          return b.sortKey - a.sortKey;
        });

        var topDxList = evaluatedDx.filter(function (x) {
          return x.status === 'MUNCUL' || x.status === 'Pertimbangan';
        });
        currentEvaluatedDx = topDxList;

        var currentSlideIdx = 0;

        function updateCarouselProgress() {
          var total = topDxList.length;
          var countEl = document.getElementById('dx-step-count');
          var barEl = document.getElementById('dx-step-bar');
          var prevBtn = document.getElementById('btn-dx-prev');
          var nextBtn = document.getElementById('btn-dx-next');

          if (total === 0) {
            if (countEl) countEl.textContent = 'Diagnosis 0 dari 0';
            if (barEl) barEl.style.width = '0%';
            if (prevBtn) prevBtn.disabled = true;
            if (nextBtn) nextBtn.disabled = true;
            updateRekomendasiPemeriksaan(null);
            return;
          }

          if (countEl) countEl.textContent = 'Diagnosis ' + (currentSlideIdx + 1) + ' dari ' + total;
          if (barEl) barEl.style.width = Math.round(((currentSlideIdx + 1) / total) * 100) + '%';
          if (dxContainer) dxContainer.style.transform = 'translateX(-' + (currentSlideIdx * 100) + '%)';

          if (prevBtn) prevBtn.disabled = currentSlideIdx === 0;
          if (nextBtn) nextBtn.disabled = currentSlideIdx === total - 1;

          updateRekomendasiPemeriksaan(topDxList[currentSlideIdx]);
        }

        function updateRekomendasiPemeriksaan(diagnosisItem) {
          var pxFisikUl = document.getElementById('res-px-fisik');
          if (pxFisikUl) {
            pxFisikUl.innerHTML = (diagnosisItem && diagnosisItem.pxFisik && diagnosisItem.pxFisik.length)
              ? diagnosisItem.pxFisik.map(function (pf) { return '<li><svg class="ic ic-sm"><use href="#i-check"/></svg>' + pf + '</li>'; }).join('')
              : '<li><svg class="ic ic-sm"><use href="#i-info"/></svg>Pemeriksaan fisik terarah sesuai standar PPK dokter umum (tidak dimodelkan di matriks keluhan ini).</li>';
          }

          var pxPenunjangUl = document.getElementById('res-px-penunjang');
          if (pxPenunjangUl) {
            pxPenunjangUl.innerHTML = (diagnosisItem && diagnosisItem.pxPenunjang && diagnosisItem.pxPenunjang.length)
              ? diagnosisItem.pxPenunjang.map(function (pp) { return '<li><svg class="ic ic-sm"><use href="#i-check"/></svg>' + pp + '</li>'; }).join('')
              : '<li><svg class="ic ic-sm"><use href="#i-info"/></svg>Pemeriksaan penunjang sesuai indikasi klinis dokter di FKTP.</li>';
          }
        }

        if (topDxList.length === 0) {
          dxContainer.innerHTML = 
            '<div class="dx-carousel-slide">' +
              '<div style="padding: 1.5rem; background: var(--surface, #fff); border: 1px dashed var(--line, #cbd5e1); border-radius: 8px; text-align: center;">' +
                '<p style="color: var(--muted, #64748b); margin: 0; font-size: 0.9rem;">' +
                  'Belum ada diagnosis yang memenuhi kriteria <b>minimal 1 Inti (I) dan 1 Pendukung (P)</b> (atau <b>Pertimbangan</b>) berdasarkan keluhan yang dilaporkan.' +
                '</p>' +
              '</div>' +
            '</div>';
          updateCarouselProgress();
        } else {
          dxContainer.innerHTML = topDxList.map(function (item, idx) {
            var isTop = idx === 0;
            var isMuncul = item.status === 'MUNCUL';
            var statusLabel = isMuncul
              ? 'Kandidat Utama'
              : (item.isExclusion ? 'Pertimbangan (Eksklusi)' : 'Pertimbangan');
            var badgeClass = isMuncul ? 'badge-info' : 'badge-warn';
            var barClass = isMuncul ? '' : 'warn';

            var extraBadges = '';
            if (item.skdi) extraBadges += ' · SKDI ' + item.skdi;
            if (item.notIn144) extraBadges += ' · <span style="color:var(--warn)">Non-144</span>';

            var referralNoteHtml = item.needsReferralNote
              ? '<div class="alert alert-warn" style="padding:.55rem .8rem; margin-top:.25rem;"><svg class="ic ic-sm"><use href="#i-alert"/></svg><p class="xs"><b>Tingkat kemampuan 3B:</b> Pertimbangkan stabilisasi awal dan evaluasi/rujukan lanjut.</p></div>'
              : '';

            var criteriaListHtml = item.matchedLabels.map(function (m) {
              var tagBg = m.weight === 3 ? 'var(--primary-50)' : m.weight === 2 ? 'var(--success-bg)' : 'var(--warn-bg)';
              var tagColor = m.weight === 3 ? 'var(--primary-700)' : m.weight === 2 ? 'var(--success)' : 'var(--warn)';
              return '<li style="font-size:0.85rem; color:#475569; margin-bottom:5px; line-height:1.35; display:flex; align-items:center; gap:0.4rem;">' +
                '<span style="font-size:0.72rem; font-weight:700; padding:0.1rem 0.4rem; border-radius:4px; background:' + tagBg + '; color:' + tagColor + '; flex:none;">' + m.tag + '</span>' +
                '<span>' + m.label + '</span>' +
              '</li>';
            }).join('');

            return (
              '<div class="dx-carousel-slide">' +
                '<div class="dx ' + (isTop ? 'sel' : '') + '" data-idx="' + idx + '" style="background:#fff; border:1.5px solid var(--line); border-radius:var(--radius); padding:1.25rem;">' +
                  '<div class="dx-top">' +
                    '<div>' +
                      '<div class="dx-name" style="font-size:1.15rem; font-weight:700;">' + item.name + '</div>' +
                      '<div class="dx-code">' + item.icd + ' · Peringkat #' + (idx + 1) + extraBadges + '</div>' +
                    '</div>' +
                    '<div style="text-align:right;">' +
                      '<span class="badge ' + badgeClass + '" style="font-size:0.82rem; padding:0.28rem 0.7rem;">' +
                        statusLabel +
                      '</span>' +
                      '<div class="xs muted" style="margin-top:0.25rem; font-weight:600;">' +
                        item.intiCount + ' Inti · ' + item.pendukungCount + ' Pendukung · ' + item.risikoCount + ' Risiko' +
                      '</div>' +
                    '</div>' +
                  '</div>' +

                  referralNoteHtml +

                  '<div class="bar ' + barClass + '" style="height:10px; margin-top:0.6rem;"><i style="width:' + item.percent + '%"></i></div>' +

                  '<details style="margin-top:0.75rem; cursor:pointer;" open>' +
                    '<summary style="font-size:0.88rem; font-weight:700; color:var(--primary);">' +
                      'Kriteria yang Cocok (' + item.matchedCodes.length + ' Gejala)' +
                    '</summary>' +
                    '<ul style="margin:0.5rem 0; padding-left:0.25rem; list-style:none;">' +
                      criteriaListHtml +
                    '</ul>' +
                  '</details>' +

                  '<label class="pick mt-2" style="margin-top:0.75rem; padding-top:0.5rem; border-top:1px solid var(--line-2); display:flex; align-items:center; gap:0.5rem; cursor:pointer;">' +
                    '<input type="checkbox" ' + (isTop ? 'checked' : '') + '> ' +
                    '<b>Pilih ' + item.name + ' sebagai diagnosis kerja</b>' +
                  '</label>' +
                '</div>' +
              '</div>'
            );
          }).join('');

          // Navigasi Slider
          var prevBtn = document.getElementById('btn-dx-prev');
          var nextBtn = document.getElementById('btn-dx-next');
          if (prevBtn) {
            prevBtn.onclick = function () {
              if (currentSlideIdx > 0) {
                currentSlideIdx--;
                updateCarouselProgress();
              }
            };
          }
          if (nextBtn) {
            nextBtn.onclick = function () {
              if (currentSlideIdx < topDxList.length - 1) {
                currentSlideIdx++;
                updateCarouselProgress();
              }
            };
          }

          updateCarouselProgress();
        }
      }
    }
  }

  // ---------- 7. Filter Tab Dashboard Dokter ----------
  document.querySelectorAll('.tabs').forEach(function (t) {
    t.addEventListener('click', function (e) {
      var b = e.target.closest('.tab'); if (!b) return;
      t.querySelectorAll('.tab').forEach(function (x) { x.classList.remove('active'); });
      b.classList.add('active');
      var f = b.getAttribute('data-filter');
      document.querySelectorAll('[data-status]').forEach(function (r) {
        r.style.display = (f === 'semua' || r.getAttribute('data-status') === f) ? '' : 'none';
      });
    });
  });

  // ---------- 8. Checkbox Selection Delegasi & Sinkronisasi Rekomendasi ----------
  document.addEventListener('change', function (e) {
    if (e.target.matches('.dx input[type=checkbox]')) {
      var card = e.target.closest('.dx');
      card.classList.toggle('sel', e.target.checked);

      // Jika dicentang, update rekomendasi pemeriksaan sesuai kartu ini
      if (e.target.checked && typeof currentEvaluatedDx !== 'undefined') {
        var idx = parseInt(card.getAttribute('data-idx'), 10);
        if (!isNaN(idx) && currentEvaluatedDx[idx]) {
          var selectedDx = currentEvaluatedDx[idx];
          var pxFisikUl = document.getElementById('res-px-fisik');
          if (pxFisikUl && selectedDx.pxFisik) {
            pxFisikUl.innerHTML = selectedDx.pxFisik.map(function (pf) {
              return '<li><svg class="ic ic-sm"><use href="#i-check"/></svg>' + pf + '</li>';
            }).join('');
          }
          var pxPenunjangUl = document.getElementById('res-px-penunjang');
          if (pxPenunjangUl && selectedDx.pxPenunjang) {
            pxPenunjangUl.innerHTML = selectedDx.pxPenunjang.map(function (pp) {
              return '<li><svg class="ic ic-sm"><use href="#i-check"/></svg>' + pp + '</li>';
            }).join('');
          }
        }
      }
    }
  });
})();