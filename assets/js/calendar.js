(function () {
    const publicRoot = document.getElementById('publicCalendar');
    const homeRoot = document.getElementById('homeCalendar');
    if (!publicRoot && !homeRoot) return;

    const STORE_KEY = 'msuHubCalendarV1';
    const THAI_MONTHS = [
        'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
        'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
    ];
    const DOW = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];
    const TYPES = {
        register: { label: 'ลงทะเบียน / เพิ่ม-ถอน', cls: 'cal-register' },
        exam: { label: 'สอบ', cls: 'cal-exam' },
        payment: { label: 'ชำระเงิน', cls: 'cal-payment' },
        holiday: { label: 'วันหยุด', cls: 'cal-holiday' },
        other: { label: 'กำหนดการอื่น ๆ', cls: 'cal-other' }
    };

    const DEMO_EVENTS = [
        {
            id: 'reg-late-2569',
            title: 'ลงทะเบียนเรียนล่าช้า / เพิ่ม-ถอนรายวิชา ภาคปลาย 2569',
            start: '2026-11-23',
            end: '2026-11-29',
            type: 'register',
            detail: 'ดำเนินการผ่านระบบ REG (ข้อมูลตัวอย่างเพื่อสาธิตปฏิทิน)\nตรวจสอบเงื่อนไขและค่าปรับจากประกาศกองทะเบียนและประมวลผล'
        },
        {
            id: 'holiday-father-2569',
            title: 'วันคล้ายวันพระบรมราชสมภพ ร.9 / วันพ่อแห่งชาติ',
            start: '2026-12-05',
            end: '2026-12-05',
            type: 'holiday',
            detail: 'วันหยุดราชการ งดการเรียนการสอนและปิดทำการหน่วยงาน'
        },
        {
            id: 'payment-tuition-2569',
            title: 'ช่วงเวลาชำระค่าธรรมเนียมการศึกษา (รอบปกติ)',
            start: '2026-12-08',
            end: '2026-12-15',
            type: 'payment',
            detail: 'พิมพ์ใบแจ้งยอดและชำระเงินผ่านช่องทางที่มหาวิทยาลัยกำหนด\nกรุณาเก็บหลักฐานการชำระเงินไว้ตรวจสอบ'
        },
        {
            id: 'holiday-const-2569',
            title: 'วันรัฐธรรมนูญ',
            start: '2026-12-10',
            end: '2026-12-10',
            type: 'holiday',
            detail: 'วันหยุดราชการประจำปี'
        },
        {
            id: 'withdraw-w-2569',
            title: 'ยื่นคำร้องขอถอนรายวิชา (ติด W) ภาคปลาย',
            start: '2026-12-14',
            end: '2026-12-20',
            type: 'register',
            detail: 'ตรวจสอบกำหนดเวลาและขั้นตอนการขออนุมัติจากอาจารย์ผู้สอนและอาจารย์ที่ปรึกษา'
        },
        {
            id: 'midterm-2569',
            title: 'ช่วงสอบกลางภาค ภาคการศึกษาปลาย',
            start: '2026-12-21',
            end: '2026-12-26',
            type: 'exam',
            detail: 'ตรวจสอบตารางสอบ วัน เวลา และห้องสอบล่วงหน้าในระบบ REG'
        },
        {
            id: 'grad-check-2569',
            title: 'แจ้งตรวจสอบรายชื่อผู้คาดว่าจะสำเร็จการศึกษา',
            start: '2026-12-28',
            end: '2026-12-30',
            type: 'other',
            detail: 'สำหรับนิสิตชั้นปีสุดท้าย โปรดตรวจสอบข้อมูลทะเบียนประวัติและหน่วยกิตกับคณะ'
        },
        {
            id: 'holiday-ny-2569',
            title: 'วันสิ้นปี - วันขึ้นปีใหม่',
            start: '2026-12-31',
            end: '2027-01-01',
            type: 'holiday',
            detail: 'วันหยุดราชการเทศกาลปีใหม่'
        },
        {
            id: 'final-prep-2570',
            title: 'ประกาศตารางสอบปลายภาค (ตัวอย่าง)',
            start: '2027-01-11',
            end: '2027-01-11',
            type: 'exam',
            detail: 'ตรวจสอบห้องสอบและเลขที่นั่งสอบผ่านระบบบริการการศึกษา'
        }
    ];

    function esc(v) {
        return String(v ?? '').replace(/[&<>"']/g, c => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[c]));
    }

    function pad(n) {
        return String(n).padStart(2, '0');
    }

    function iso(y, m, d) {
        return `${y}-${pad(m + 1)}-${pad(d)}`;
    }

    function formatThaiDate(str) {
        const [y, m, d] = str.split('-').map(Number);
        return `${d} ${THAI_MONTHS[m - 1]} ${y + 543}`;
    }

    function formatRange(ev) {
        if (!ev.end || ev.end === ev.start) return formatThaiDate(ev.start);
        const [y1, m1, d1] = ev.start.split('-').map(Number);
        const [y2, m2, d2] = ev.end.split('-').map(Number);
        if (y1 === y2 && m1 === m2) {
            return `${d1}–${d2} ${THAI_MONTHS[m1 - 1]} ${y1 + 543}`;
        }
        return `${formatThaiDate(ev.start)} – ${formatThaiDate(ev.end)}`;
    }

    function getEvents() {
        try {
            const raw = localStorage.getItem(STORE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed) && parsed.length) return parsed;
            }
        } catch (e) { /* ignore storage errors */ }
        return DEMO_EVENTS;
    }

    const now = new Date();
    const todayIso = iso(now.getFullYear(), now.getMonth(), now.getDate());
    let viewYear = now.getFullYear();
    let viewMonth = now.getMonth();
    let pickedIso = todayIso;
    let showAllMonth = false;

    function eventsForDay(dateIso, events) {
        return events.filter(ev => {
            const end = ev.end || ev.start;
            return dateIso >= ev.start && dateIso <= end;
        });
    }

    function eventsForMonth(y, m, events) {
        const monthStart = iso(y, m, 1);
        const lastDay = new Date(y, m + 1, 0).getDate();
        const monthEnd = iso(y, m, lastDay);
        return events.filter(ev => {
            const end = ev.end || ev.start;
            return ev.start <= monthEnd && end >= monthStart;
        });
    }

    function render() {
        const events = getEvents();
        if (publicRoot) renderPublic(events);
        if (homeRoot) renderHomeCalendar(events);
        if (window.lucide) lucide.createIcons();
    }

    function renderPublic(events) {
        const root = publicRoot;
        const firstDow = new Date(viewYear, viewMonth, 1).getDay();
        const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
        const prevMonthDays = new Date(viewYear, viewMonth, 0).getDate();

        const cells = [];
        for (let i = firstDow - 1; i >= 0; i--) {
            cells.push(`<div class="cal-day is-out" aria-hidden="true"><span>${prevMonthDays - i}</span><span class="cal-dots"></span></div>`);
        }

        for (let d = 1; d <= daysInMonth; d++) {
            const dateIso = iso(viewYear, viewMonth, d);
            const dayEvents = eventsForDay(dateIso, events);
            const types = [...new Set(dayEvents.map(e => TYPES[e.type] ? e.type : 'other'))].slice(0, 4);
            const dots = types.map(t => `<i class="${TYPES[t].cls}" title="${esc(TYPES[t].label)}"></i>`).join('');
            const cls = [
                'cal-day',
                dayEvents.length ? 'has-event' : '',
                dateIso === todayIso ? 'today' : '',
                !showAllMonth && dateIso === pickedIso ? 'picked' : ''
            ].filter(Boolean).join(' ');
            cells.push(
                `<button type="button" class="${cls}" data-date="${dateIso}" aria-label="${formatThaiDate(dateIso)}">${d}<span class="cal-dots">${dots}</span></button>`
            );
        }

        const totalCells = cells.length;
        const remainder = totalCells % 7;
        if (remainder !== 0) {
            const fill = 7 - remainder;
            for (let i = 1; i <= fill; i++) {
                cells.push(`<div class="cal-day is-out" aria-hidden="true"><span>${i}</span><span class="cal-dots"></span></div>`);
            }
        }

        const visibleEvents = showAllMonth
            ? eventsForMonth(viewYear, viewMonth, events)
            : eventsForDay(pickedIso, events);

        const agendaHeading = showAllMonth
            ? `กำหนดการทั้งหมดในเดือน${THAI_MONTHS[viewMonth]} ${viewYear + 543}`
            : `กำหนดการวันที่ ${formatThaiDate(pickedIso)}`;

        const listHtml = visibleEvents.length
            ? `<ul class="cal-list">${visibleEvents.map(ev => {
                const t = TYPES[ev.type] || TYPES.other;
                return `<li class="cal-item">
                    <span class="cal-badge ${t.cls}">${esc(t.label)}</span>
                    <div class="fw-bold">${esc(ev.title)}</div>
                    <div class="small text-secondary mb-1"><i data-lucide="clock" style="width:13px;height:13px;vertical-align:-2px"></i> ${esc(formatRange(ev))}</div>
                    ${ev.detail ? `<div class="cal-detail">${esc(ev.detail)}</div>` : ''}
                </li>`;
            }).join('')}</ul>`
            : `<div class="cal-empty">
                <i data-lucide="calendar-check" class="mb-2" style="width:28px;height:28px;color:#9aa1aa"></i>
                <div class="fw-semibold text-dark mb-1">ไม่มีกำหนดการในวันที่เลือก</div>
                <div>คลิกวันที่ที่มีจุดสี หรือกด "ดูทั้งเดือน" เพื่อดูรายการทั้งหมด</div>
               </div>`;

        const legendHtml = Object.keys(TYPES).map(k =>
            `<span class="cal-legend-item"><span class="cal-legend-dot ${TYPES[k].cls}"></span>${esc(TYPES[k].label)}</span>`
        ).join('');

        root.innerHTML = `
            <section class="panel p-3 p-md-4">
                <div class="row g-4 align-items-stretch">
                    <div class="col-lg-7">
                        <div class="cal-head">
                            <div>
                                <span class="eyebrow">ACADEMIC SCHEDULE</span>
                                <h2 class="h5 fw-bold mb-0 mt-1">${THAI_MONTHS[viewMonth]} ${viewYear + 543}</h2>
                            </div>
                            <div class="d-flex flex-wrap gap-2">
                                <button type="button" class="btn btn-outline-secondary btn-sm" id="calPrev" aria-label="เดือนก่อนหน้า">
                                    <i data-lucide="chevron-left"></i>
                                </button>
                                <button type="button" class="btn btn-outline-dark btn-sm px-3" id="calToday">วันนี้</button>
                                <button type="button" class="btn btn-outline-secondary btn-sm" id="calNext" aria-label="เดือนถัดไป">
                                    <i data-lucide="chevron-right"></i>
                                </button>
                            </div>
                        </div>
                        <div class="cal-grid mb-1">
                            ${DOW.map(d => `<div class="cal-dow">${d}</div>`).join('')}
                        </div>
                        <div class="cal-grid">
                            ${cells.join('')}
                        </div>
                        <div class="cal-legend">
                            ${legendHtml}
                        </div>
                    </div>
                    <div class="col-lg-5">
                        <div class="cal-agenda">
                            <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3 pb-2 border-bottom">
                                <h3 class="h6 fw-bold mb-0">${esc(agendaHeading)}</h3>
                                <button type="button" class="btn btn-sm ${showAllMonth ? 'btn-dark-soft' : 'btn-outline-dark'} rounded-pill px-3" id="calToggleMonth">
                                    ${showAllMonth ? 'ดูเฉพาะวันที่เลือก' : 'ดูทั้งเดือน'}
                                </button>
                            </div>
                            <div class="cal-agenda-scroll flex-grow-1">
                                ${listHtml}
                            </div>
                            <div class="small-muted mt-3 pt-2 border-top">
                                หมายเหตุ: กำหนดการในปฏิทินเป็นข้อมูลตัวอย่างสำหรับสาธิตการใช้งาน
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;

        root.querySelector('#calPrev')?.addEventListener('click', () => {
            viewMonth--;
            if (viewMonth < 0) {
                viewMonth = 11;
                viewYear--;
            }
            showAllMonth = true;
            render();
        });

        root.querySelector('#calNext')?.addEventListener('click', () => {
            viewMonth++;
            if (viewMonth > 11) {
                viewMonth = 0;
                viewYear++;
            }
            showAllMonth = true;
            render();
        });

        root.querySelector('#calToday')?.addEventListener('click', () => {
            viewYear = now.getFullYear();
            viewMonth = now.getMonth();
            pickedIso = todayIso;
            showAllMonth = false;
            render();
        });

        root.querySelector('#calToggleMonth')?.addEventListener('click', () => {
            showAllMonth = !showAllMonth;
            render();
        });

        root.querySelectorAll('[data-date]').forEach(btn => {
            btn.addEventListener('click', () => {
                pickedIso = btn.dataset.date;
                showAllMonth = false;
                render();
            });
        });
    }

    function renderHomeCalendar(events) {
        const root = homeRoot;
        const firstDow = new Date(viewYear, viewMonth, 1).getDay();
        const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
        const prevMonthDays = new Date(viewYear, viewMonth, 0).getDate();

        const cells = [];
        for (let i = firstDow - 1; i >= 0; i--) {
            cells.push(`<div class="cal-day is-out" aria-hidden="true"><span>${prevMonthDays - i}</span></div>`);
        }
        for (let d = 1; d <= daysInMonth; d++) {
            const dateIso = iso(viewYear, viewMonth, d);
            const dayEvents = eventsForDay(dateIso, events);
            const types = [...new Set(dayEvents.map(e => TYPES[e.type] ? e.type : 'other'))].slice(0, 3);
            const dots = types.map(t => `<i class="${TYPES[t].cls}"></i>`).join('');
            const cls = [
                'cal-day',
                dayEvents.length ? 'has-event' : '',
                dateIso === todayIso ? 'today' : '',
                dateIso === pickedIso ? 'picked' : ''
            ].filter(Boolean).join(' ');
            cells.push(
                `<button type="button" class="${cls}" data-date="${dateIso}" aria-label="${formatThaiDate(dateIso)}">${d}${dots ? `<span class="cal-dots">${dots}</span>` : ''}</button>`
            );
        }
        const rem = cells.length % 7;
        if (rem !== 0) {
            for (let i = 1; i <= 7 - rem; i++) {
                cells.push(`<div class="cal-day is-out" aria-hidden="true"><span>${i}</span></div>`);
            }
        }

        const pickedEvents = eventsForDay(pickedIso, events);
        const monthEvents = pickedEvents.length ? pickedEvents : eventsForMonth(viewYear, viewMonth, events).slice(0, 3);
        const summaryTitle = pickedEvents.length
            ? `กำหนดการวันที่ ${formatThaiDate(pickedIso)}`
            : `กำหนดการสำคัญเดือน${THAI_MONTHS[viewMonth]}`;

        const summaryRows = monthEvents.length
            ? monthEvents.map(ev => `<div class="home-cal-summary-row"><i data-lucide="calendar-days"></i><span><strong>${esc(formatRange(ev))}</strong> — ${esc(ev.title)}</span></div>`).join('')
            : `<div class="home-cal-summary-row"><i data-lucide="info"></i><span>ไม่มีกำหนดการในเดือนนี้</span></div>`;

        root.innerHTML = `
            <div class="home-cal">
                <div class="cal-head mb-2">
                    <button type="button" class="btn btn-outline-secondary btn-sm" id="homeCalPrev" aria-label="เดือนก่อนหน้า"><i data-lucide="chevron-left"></i></button>
                    <strong class="fs-6">${THAI_MONTHS[viewMonth]} ${viewYear + 543}</strong>
                    <button type="button" class="btn btn-outline-secondary btn-sm" id="homeCalNext" aria-label="เดือนถัดไป"><i data-lucide="chevron-right"></i></button>
                </div>
                <div class="cal-grid mb-1">
                    ${DOW.map(d => `<div class="cal-dow">${d}</div>`).join('')}
                </div>
                <div class="cal-grid">
                    ${cells.join('')}
                </div>
                <div class="home-cal-summary">
                    <div class="fw-bold small mb-1">${esc(summaryTitle)}</div>
                    ${summaryRows}
                </div>
            </div>
        `;

        root.querySelector('#homeCalPrev')?.addEventListener('click', () => {
            viewMonth--;
            if (viewMonth < 0) { viewMonth = 11; viewYear--; }
            render();
        });
        root.querySelector('#homeCalNext')?.addEventListener('click', () => {
            viewMonth++;
            if (viewMonth > 11) { viewMonth = 0; viewYear++; }
            render();
        });
        root.querySelectorAll('[data-date]').forEach(btn => {
            btn.addEventListener('click', () => {
                pickedIso = btn.dataset.date;
                render();
            });
        });
    }

    document.addEventListener('DOMContentLoaded', render);
})();
