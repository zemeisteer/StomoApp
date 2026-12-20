/**
 * Fills the demo clinic with believable activity (patients, visits, money, stock, leads, plans)
 * so the site and the admin panel look alive when shown to a client.
 *
 * - Runs only with DEMO_DATA=true. Never enable it for a real clinic.
 * - Every generated row has an id starting with "demo-". Each run deletes those rows and creates them
 *   again around the current date; edits made to them are lost. Rows without the prefix stay as they are,
 *   except records attached to a demo patient, which go together with that patient.
 * - Catalog rows (doctors, services, articles, FAQs) are only added when missing, never overwritten.
 * - Patients are invented and their numbers use the 000 block, so no real person is contacted.
 */
const { randomBytes } = require('crypto');
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const C = require('./demo-catalog');

const prisma = new PrismaClient();

const HISTORY_DAYS = 230;
const FUTURE_DAYS = 21;
const DAY = 86400000;
const MIN = 60000;
const TZ_OFFSET = 5 * 3600000; // Asia/Tashkent, no daylight saving
const WEEKDAYS = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];

// Fixed seed: two runs on the same day give the same clinic
let state = 20261;
const rnd = () => {
  state = (state + 0x6d2b79f5) | 0;
  let t = Math.imul(state ^ (state >>> 15), 1 | state);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const int = (min, max) => min + Math.floor(rnd() * (max - min + 1));
const pick = (list) => list[Math.floor(rnd() * list.length)];
const weighted = (pairs) => {
  let r = rnd() * pairs.reduce((s, p) => s + p[1], 0);
  for (const [value, w] of pairs) if ((r -= w) < 0) return value;
  return pairs[pairs.length - 1][0];
};
const minutes = (hhmm) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5));
const id = (kind, n) => `demo-${kind}-${n}`;

async function insert(model, rows) {
  for (let i = 0; i < rows.length; i += 500) await model.createMany({ data: rows.slice(i, i + 500) });
}

async function ensureCatalog() {
  for (const s of C.SPECIALTIES) await prisma.specialty.upsert({ where: { slug: s.slug }, update: {}, create: s });
  for (const { from, to, ...s } of C.SERVICES) {
    await prisma.service.upsert({ where: { slug: s.slug }, update: {}, create: { ...s, priceFrom: from * 100, priceTo: to * 100 } });
  }
  for (const { specialty, branches, services, days, ...d } of C.DOCTORS) {
    if (await prisma.doctor.findUnique({ where: { slug: d.slug }, select: { id: true } })) continue;
    const spec = await prisma.specialty.findUnique({ where: { slug: specialty }, select: { id: true } });
    const schedules = days.map((dayOfWeek) => ({
      dayOfWeek,
      branchId: branches[0],
      startTime: dayOfWeek === 'SUNDAY' ? '10:00' : '09:00',
      endTime: dayOfWeek === 'SUNDAY' ? '16:00' : '18:00',
      breakStart: '13:00',
      breakEnd: '14:00',
    }));
    await prisma.doctor.create({
      data: {
        ...d,
        ...(spec ? { specialties: { create: [{ specialtyId: spec.id }] } } : {}),
        branches: { create: branches.map((branchId) => ({ branchId })) },
        services: { create: services.map((serviceId) => ({ serviceId })) },
        schedules: { create: schedules },
      },
    });
  }
  for (const [doctorId, services] of Object.entries(C.EXTRA_SERVICES)) {
    if (!(await prisma.doctor.findUnique({ where: { id: doctorId }, select: { id: true } }))) continue;
    await prisma.doctorService.createMany({ data: services.map((serviceId) => ({ doctorId, serviceId })), skipDuplicates: true });
  }
  for (const { daysAgo, ...a } of C.ARTICLES) {
    await prisma.article.upsert({
      where: { slug: a.slug },
      update: {},
      create: { ...a, status: 'PUBLISHED', publishedAt: new Date(Date.now() - daysAgo * DAY) },
    });
  }
  for (const [slug, coverImageUrl] of Object.entries(C.ARTICLE_COVERS)) {
    await prisma.article.updateMany({ where: { slug, coverImageUrl: null }, data: { coverImageUrl } });
  }
  for (const [i, [questionUz, questionRu, answerUz, answerRu]] of C.FAQS.entries()) {
    if (await prisma.fAQ.findFirst({ where: { questionUz }, select: { id: true } })) continue;
    await prisma.fAQ.create({ data: { questionUz, questionRu, answerUz, answerRu, sortOrder: 5 + i } });
  }
  for (const [doctorId, [payType, percentage, monthlySalary]] of Object.entries(C.COMMISSIONS)) {
    if (!(await prisma.doctor.findUnique({ where: { id: doctorId }, select: { id: true } }))) continue;
    await prisma.doctorCommission.upsert({ where: { doctorId }, update: {}, create: { doctorId, payType, percentage, monthlySalary } });
  }
  // Nobody can log in as these people: the password is random and is not stored anywhere.
  for (const [email, fullName, role, branchId, monthlySalary] of C.STAFF) {
    if (await prisma.staffUser.findUnique({ where: { email }, select: { id: true } })) continue;
    const passwordHash = await bcrypt.hash(randomBytes(32).toString('hex'), 12);
    await prisma.staffUser.create({
      data: { email, fullName, role, branchId, passwordHash, compensation: { create: { payType: 'SALARY', monthlySalary } } },
    });
  }
}

async function removeOldDemo() {
  const demo = { startsWith: 'demo-' };
  const ofDemoPatient = { OR: [{ id: demo }, { patientId: demo }] };
  await prisma.$transaction(
    [
      prisma.notificationJob.deleteMany({ where: { OR: [{ id: demo }, { appointment: { OR: [{ id: demo }, { patientId: demo }] } }] } }),
      prisma.payment.deleteMany({ where: ofDemoPatient }),
      prisma.treatmentPlan.deleteMany({ where: ofDemoPatient }),
      prisma.invoice.deleteMany({ where: ofDemoPatient }),
      prisma.review.deleteMany({ where: ofDemoPatient }),
      prisma.appointment.deleteMany({ where: ofDemoPatient }),
      prisma.patient.deleteMany({ where: { id: demo } }),
      prisma.lead.deleteMany({ where: { id: demo } }),
      prisma.cashShift.deleteMany({ where: { id: demo } }),
      prisma.inventoryItem.deleteMany({ where: { id: demo } }),
      prisma.auditLog.deleteMany({ where: { id: demo } }),
    ],
  );
}

async function main() {
  if (process.env.DEMO_DATA !== 'true') throw new Error('Set DEMO_DATA=true to load the demo data (never on a real clinic).');

  await ensureCatalog();
  await removeOldDemo();

  const now = Date.now();
  const today = Math.floor((now + TZ_OFFSET) / DAY) * DAY - TZ_OFFSET; // Tashkent midnight
  const dayKey = (t) => new Date(t + TZ_OFFSET).toISOString().slice(0, 10);

  const services = new Map((await prisma.service.findMany({ where: { isActive: true, isArchived: false } })).map((s) => [s.id, s]));
  const doctors = await prisma.doctor.findMany({
    where: { isActive: true, isArchived: false, id: { in: Object.keys(C.SERVICE_MIX) } },
    include: { schedules: { where: { isActive: true } } },
    orderBy: { sortOrder: 'asc' },
  });
  const staff = await prisma.staffUser.findMany({ where: { email: { in: C.STAFF.map((s) => s[0]) } } });
  const cashier = new Map(staff.filter((s) => s.branchId).map((s) => [s.branchId, s.id]));
  // Real bookings keep their slot
  const real = await prisma.appointment.findMany({
    where: { startTime: { gte: new Date(today - HISTORY_DAYS * DAY) }, status: { in: ['PENDING', 'CONFIRMED', 'CHECKED_IN', 'COMPLETED'] } },
    select: { doctorId: true, startTime: true, endTime: true },
  });

  const patients = [];
  const appointments = [];
  const items = [];
  const history = [];
  const invoices = [];
  const payments = [];
  const audit = [];
  const jobs = [];
  const phones = new Set((await prisma.patient.findMany({ select: { phone: true } })).map((p) => p.phone));
  const names = new Set();

  const newPatient = (child, createdAt) => {
    const female = rnd() < 0.54;
    let phone;
    do phone = `+998${pick(['90', '91', '93', '94', '97', '99'])}000${String(int(1000, 9999))}`;
    while (phones.has(phone));
    phones.add(phone);
    let fullName;
    let tries = 0;
    do fullName = `${pick(female ? C.FEMALE : C.MALE)} ${pick(C.SURNAMES)}${female ? 'a' : ''}`;
    while (names.has(fullName) && ++tries < 40);
    names.add(fullName);
    const age = child ? int(3, 13) : int(18, 68);
    const p = {
      id: id('patient', patients.length + 1),
      fullName,
      phone,
      birthDate: new Date(Date.UTC(new Date(now).getUTCFullYear() - age, int(0, 11), int(1, 28))),
      preferredLanguage: rnd() < 0.8 ? 'uz' : 'ru',
      notes: rnd() < 0.08 ? pick(['Penitsillinga allergiya', 'Qon bosimi yuqori, anesteziyani ehtiyot tanlash kerak', "Ertalabki vaqtni afzal ko'radi", 'Qandli diabet, 2-tur']) : null,
      createdAt,
    };
    patients.push(p);
    return p;
  };
  const pools = { adult: [], child: [] };
  let pendingLeft = 9;

  for (let d = -HISTORY_DAYS; d <= FUTURE_DAYS; d++) {
    const dayStart = today + d * DAY;
    const weekday = WEEKDAYS[new Date(dayStart + TZ_OFFSET).getUTCDay()];
    // The clinic grows over time; the calendar ahead thins out
    const fill = d <= 0 ? 0.14 + 0.26 * ((d + HISTORY_DAYS) / HISTORY_DAYS) : Math.max(0.06, 0.42 - d * 0.03);

    for (const doctor of doctors) {
      for (const sch of doctor.schedules.filter((s) => s.dayOfWeek === weekday)) {
        const close = minutes(sch.endTime);
        const breakFrom = sch.breakStart ? minutes(sch.breakStart) : close;
        const breakTo = sch.breakEnd ? minutes(sch.breakEnd) : close;
        for (let at = minutes(sch.startTime); at < close; ) {
          if (at >= breakFrom && at < breakTo) at = breakTo;
          if (rnd() > fill) {
            at += 30;
            continue;
          }
          const pool = pools[doctor.id === 'doc-umarova' ? 'child' : 'adult'];
          const known = pool.filter((e) => e.visits < 6 && d - e.last >= 5 && d - e.last <= 50 && (e.doctorId === doctor.id || e.roams));
          const entry = known.length && rnd() < (d > 0 ? 0.93 : 0.62) ? pick(known) : null;
          const mix = C.SERVICE_MIX[doctor.id];
          const service = services.get(weighted(entry ? mix.repeat : mix.first));
          const end = service && at + service.durationMinutes;
          const startTime = new Date(dayStart + at * MIN);
          const endTime = service && new Date(dayStart + end * MIN);
          const taken = service && real.some((r) => r.doctorId === doctor.id && r.startTime < endTime && r.endTime > startTime);
          if (!service || taken || end > close || (at < breakFrom && end > breakFrom)) {
            at += 30;
            continue;
          }

          // Booked a few hours to a week ahead; upcoming visits were booked at some point in the last 12 days
          const bookedAt = startTime.getTime() - int(3, 160) * 3600000;
          const createdAt = new Date(bookedAt < now - 5 * MIN ? bookedAt : now - int(20, 12 * 24 * 60) * MIN);
          let visitor = entry;
          if (!visitor) {
            visitor = { patient: newPatient(doctor.id === 'doc-umarova', createdAt), visits: 0, doctorId: doctor.id, roams: rnd() < 0.3 };
            pool.push(visitor);
          }
          visitor.visits += 1;
          visitor.last = d;

          let status;
          if (endTime.getTime() <= now) status = weighted([['COMPLETED', 86], ['CANCELLED', 8], ['NO_SHOW', 6]]);
          else if (startTime.getTime() <= now) status = 'CHECKED_IN';
          else if (d === 0) status = startTime.getTime() - now < 30 * MIN ? 'CHECKED_IN' : 'CONFIRMED';
          else if (pendingLeft > 0 && d <= 6 && rnd() < 0.2) {
            status = 'PENDING';
            pendingLeft -= 1;
          } else status = rnd() < 0.05 ? 'CANCELLED' : 'CONFIRMED';

          const apptId = id('appt', appointments.length + 1);
          const inTreatment = status === 'CHECKED_IN' && startTime.getTime() <= now;
          const done = status === 'COMPLETED';
          const finishedAt = new Date(Math.min(endTime.getTime() + int(-5, 6) * MIN, now));
          appointments.push({
            id: apptId,
            publicToken: randomBytes(24).toString('base64url'),
            patientId: visitor.patient.id,
            doctorId: doctor.id,
            serviceId: service.id,
            branchId: sch.branchId,
            status,
            startTime,
            endTime,
            serviceName: service.nameUz,
            servicePriceFrom: service.priceFrom,
            durationMinutes: service.durationMinutes,
            source: weighted([['website', 55], ['phone', 25], ['admin', 20]]),
            consentGiven: true,
            tokenExpiresAt: new Date(endTime.getTime() + 30 * DAY),
            arrivedAt: done || status === 'CHECKED_IN' ? new Date(Math.min(startTime.getTime() - int(2, 14) * MIN, now)) : null,
            actualStartTime: done || inTreatment ? startTime : null,
            actualEndTime: done ? finishedAt : null,
            createdAt,
          });
          items.push({
            id: id('item', items.length + 1),
            appointmentId: apptId,
            serviceId: service.id,
            serviceNameUz: service.nameUz,
            serviceNameRu: service.nameRu,
            durationMinutes: service.durationMinutes,
            priceFrom: service.priceFrom,
          });

          const by = cashier.get(sch.branchId) || null;
          const steps = [['PENDING', createdAt]];
          if (status !== 'PENDING') {
            const confirmedAt = new Date(Math.min(createdAt.getTime() + int(4, 50) * MIN, now));
            steps.push(['CONFIRMED', confirmedAt]);
            if (status === 'CHECKED_IN' || done) steps.push(['CHECKED_IN', new Date(Math.min(startTime.getTime() - 5 * MIN, now))]);
            if (done) steps.push(['COMPLETED', finishedAt]);
            if (status === 'NO_SHOW') steps.push(['NO_SHOW', endTime]);
            if (status === 'CANCELLED') {
              const confirmed = confirmedAt.getTime();
              steps.push(['CANCELLED', new Date(confirmed + rnd() * (Math.max(confirmed, Math.min(startTime.getTime() - 3600000, now)) - confirmed))]);
            }
          }
          if (d >= -30) {
            steps.forEach(([toStatus, at_], i) =>
              history.push({ id: id('hist', history.length + 1), appointmentId: apptId, fromStatus: i ? steps[i - 1][0] : null, toStatus, changedBy: i ? by : 'patient', createdAt: at_ }),
            );
          }
          if (d >= -4) {
            for (const [s, t] of steps.slice(1)) {
              audit.push({ userId: by, action: `appointment.status_${s.toLowerCase()}`, entity: 'Appointment', entityId: apptId, createdAt: t });
            }
            if (createdAt.getTime() > now - 6 * DAY) {
              jobs.push({
                id: id('job', jobs.length + 1),
                channel: 'SMS',
                status: 'SIMULATED',
                templateKey: 'patient_booking_received_sms',
                recipient: visitor.patient.phone,
                payload: { patientName: visitor.patient.fullName },
                appointmentId: apptId,
                attempts: 1,
                scheduledFor: createdAt,
                sentAt: createdAt,
                createdAt,
              });
            }
          }

          if (done) {
            // Invoices and payments are in so'm, catalog prices in tiyin
            const low = (service.priceFrom || 0) / 100;
            const high = Math.max(low, (service.priceTo || service.priceFrom || 0) / 100);
            const total = Math.round((low + rnd() * rnd() * (high - low)) / 10000) * 10000;
            const discount = rnd() < 0.07 ? Math.round((total * 0.1) / 1000) * 1000 : 0;
            const due = total - discount;
            const invoiceId = id('inv', invoices.length + 1);
            const base = { appointmentId: apptId, invoiceId, patientId: visitor.patient.id, recordedById: by };
            const pay = (amount, when, extra = {}) => {
              const payment = { id: id('pay', payments.length + 1), amount, method: weighted([['CASH', 34], ['CARD', 34], ['PAYME', 14], ['CLICK', 12], ['TRANSFER', 6]]), isRefund: false, note: null, refundOfId: null, recordedAt: when, createdAt: when, ...base, ...extra };
              payments.push(payment);
              if (when.getTime() > now - 4 * DAY) {
                audit.push({ userId: by, action: payment.isRefund ? 'billing.payment_refunded' : 'billing.payment_recorded', entity: 'Payment', entityId: payment.id, details: { amount, method: payment.method }, createdAt: when });
              }
              return payment;
            };
            const paidAt = new Date(Math.min(finishedAt.getTime() + int(1, 8) * MIN, now));
            const big = due >= 1500000;
            let paid = 0;
            if (rnd() < (big ? 0.3 : 0.04)) {
              const first = Math.round((due * pick([0.3, 0.5])) / 10000) * 10000;
              pay(first, paidAt, { note: "Birinchi to'lov" });
              paid = first;
              const later = paidAt.getTime() + int(12, 28) * DAY;
              if (later < now) {
                pay(due - first, new Date(later), { note: "Qoldiq to'lovi" });
                paid = due;
              }
            } else if (d > -20 && rnd() < 0.05) {
              paid = 0;
            } else {
              const payment = pay(due, paidAt);
              paid = due;
              if (rnd() < 0.006 && payment.method !== 'PAYME' && payment.method !== 'CLICK') {
                const back = Math.round((due * 0.2) / 10000) * 10000;
                if (back > 0) {
                  pay(back, new Date(Math.min(paidAt.getTime() + 3600000, now)), { isRefund: true, refundOfId: payment.id, method: payment.method, note: 'Hisob qayta kelishildi' });
                  paid -= back;
                }
              }
            }
            invoices.push({
              id: invoiceId,
              patientId: visitor.patient.id,
              appointmentId: apptId,
              doctorId: doctor.id,
              totalAmount: total,
              discount,
              status: paid >= due ? 'PAID' : paid > 0 ? 'PARTIALLY_PAID' : 'PENDING',
              notes: service.nameUz,
              createdAt: finishedAt,
            });
          }
          at = Math.ceil((end + 5) / 30) * 30;
        }
      }
    }
  }

  await insert(prisma.patient, patients);
  await insert(prisma.appointment, appointments);
  await insert(prisma.appointmentServiceItem, items);
  await insert(prisma.appointmentStatusHistory, history);
  await insert(prisma.invoice, invoices);
  await insert(prisma.payment, payments);
  await insert(prisma.notificationJob, jobs);

  // ---- Tooth charts and treatment plans for recent adult patients ----
  const recent = [];
  const seen = new Set();
  for (let i = appointments.length - 1; i >= 0 && recent.length < 90; i--) {
    const a = appointments[i];
    if (a.status !== 'COMPLETED' || a.doctorId === 'doc-umarova' || seen.has(a.patientId)) continue;
    seen.add(a.patientId);
    recent.push(a);
  }
  const teeth = [];
  const surfaces = [];
  for (const a of recent) {
    const numbers = new Set();
    for (let n = int(2, 6); n > 0; n--) numbers.add(int(1, 4) * 10 + int(1, 8));
    for (const toothNumber of numbers) {
      const condition = weighted([['FILLING', 40], ['CARIES', 28], ['CROWN', 10], ['ROOT_CANAL', 10], ['IMPLANT', 6], ['PULPITIS', 6]]);
      const toothId = id('tooth', teeth.length + 1);
      teeth.push({ id: toothId, patientId: a.patientId, doctorId: a.doctorId, appointmentId: a.id, toothNumber, condition, createdAt: a.actualEndTime });
      if (condition === 'CARIES' || condition === 'FILLING') {
        for (const surface of rnd() < 0.4 ? ['O', pick(['M', 'D'])] : ['O']) {
          surfaces.push({ id: id('surface', surfaces.length + 1), odontogramRecordId: toothId, surface, condition });
        }
      }
    }
  }
  await insert(prisma.odontogramRecord, teeth);
  await insert(prisma.toothSurfaceRecord, surfaces);

  const PLANS = [
    ['Tabassumni tiklash', [['srv-cleaning', 1, 1], ['srv-whitening', 1, 2], ['srv-veneer', 4, 3]]],
    ['Implant va qoplama', [['srv-ct', 1, 1], ['srv-implant', 1, 2], ['srv-crown', 1, 3]]],
    ["To'liq sanatsiya", [['srv-cleaning', 1, 1], ['srv-caries', 3, 2], ['srv-root-canal', 1, 2]]],
    ['Breket bilan davolash', [['srv-consultation', 1, 1], ['srv-braces', 1, 1], ['srv-braces-adjust', 8, 2]]],
    ['Milkni davolash kursi', [['srv-cleaning', 1, 1], ['srv-gum', 3, 2]]],
  ];
  const PLAN_STATUS = ['PRESENTED', 'ACCEPTED', 'IN_PROGRESS', 'IN_PROGRESS', 'DRAFT', 'COMPLETED', 'ACCEPTED', 'PRESENTED', 'DECLINED', 'IN_PROGRESS', 'COMPLETED', 'PRESENTED', 'IN_PROGRESS', 'DRAFT', 'ACCEPTED'];
  const plans = [];
  const planItems = [];
  PLAN_STATUS.forEach((status, i) => {
    const a = recent[i * 3];
    if (!a) return;
    const [title, rows] = PLANS[i % PLANS.length];
    const planId = id('plan', i + 1);
    const createdAt = a.actualEndTime;
    const later = new Date(Math.min(createdAt.getTime() + DAY, now));
    const accepted = ['ACCEPTED', 'IN_PROGRESS', 'COMPLETED'].includes(status);
    let sum = 0;
    rows.forEach(([serviceId, quantity, phase], k) => {
      const s = services.get(serviceId);
      if (!s) return;
      const unit = Math.round((s.priceFrom || 0) / 100);
      sum += unit * quantity;
      planItems.push({
        id: id('planitem', planItems.length + 1),
        planId,
        patientId: a.patientId,
        doctorId: a.doctorId,
        serviceId,
        treatmentNameUz: s.nameUz,
        treatmentNameRu: s.nameRu,
        quantity,
        unitPriceUzs: unit,
        costUzs: unit * quantity,
        phase,
        sortOrder: k,
        status: status === 'COMPLETED' ? 'COMPLETED' : status === 'IN_PROGRESS' && phase === 1 ? 'COMPLETED' : status === 'IN_PROGRESS' && phase === 2 ? 'IN_PROGRESS' : 'PLANNED',
        createdAt,
      });
    });
    plans.push({
      id: planId,
      patientId: a.patientId,
      doctorId: a.doctorId,
      title,
      status,
      createdAt,
      presentedAt: status === 'DRAFT' ? null : createdAt,
      acceptedAt: accepted ? later : null,
      acceptedByName: accepted ? patients.find((p) => p.id === a.patientId).fullName : null,
      acceptanceMethod: accepted ? 'VERBAL' : null,
      acceptedTotalUzs: accepted ? sum : null,
      declinedAt: status === 'DECLINED' ? later : null,
      declineReason: status === 'DECLINED' ? "Hozircha kechiktirmoqchi" : null,
    });
  });
  await insert(prisma.treatmentPlan, plans);
  await insert(prisma.treatmentPlanItem, planItems);

  // ---- Cash shifts: two closed weeks and today's open shift ----
  const branchOf = new Map(appointments.map((a) => [a.id, a.branchId]));
  const shifts = [];
  const openReal = await prisma.cashShift.findMany({ where: { closedAt: null }, select: { branchId: true } });
  for (const [branchId, userId] of cashier) {
    for (let d = -14; d <= 0; d++) {
      const openedAt = new Date(today + d * DAY + (8 * 60 + 50) * MIN);
      const closedAt = new Date(today + d * DAY + (20 * 60 + int(2, 15)) * MIN);
      if (openedAt.getTime() > now) continue;
      const open = closedAt.getTime() > now;
      if (open && openReal.some((s) => s.branchId === branchId)) continue;
      const cash = payments
        .filter((p) => p.method === 'CASH' && branchOf.get(p.appointmentId) === branchId && p.recordedAt >= openedAt && p.recordedAt < closedAt)
        .reduce((s, p) => s + (p.isRefund ? -p.amount : p.amount), 0);
      const expectedCash = 500000 + cash;
      const short = d === -5 ? 20000 : 0;
      shifts.push({
        id: id('shift', shifts.length + 1),
        branchId,
        openedById: userId,
        openedAt,
        openingCash: 500000,
        ...(open ? {} : { closedById: userId, closedAt, expectedCash, countedCash: expectedCash - short, note: short ? 'Qaytim berishda xato' : null }),
        createdAt: openedAt,
      });
    }
  }
  for (const s of shifts) await prisma.cashShift.create({ data: s });

  // ---- Stock, leads, reviews ----
  const admin = staff.find((s) => s.role === 'ADMIN');
  const stock = C.INVENTORY.map(([name, category, quantity, unit, minThreshold, unitCost], i) => ({
    id: id('stock', i + 1), name, category, quantity, unit, minThreshold, unitCost, createdAt: new Date(now - 90 * DAY),
  }));
  const moves = stock.flatMap((s, i) => {
    const used = [int(1, 6), int(1, 6), int(1, 5)];
    const spent = used.reduce((a, b) => a + b, 0);
    const row = (k, changeType, quantityDelta, reason, daysAgo) => ({
      id: id('move', i * 4 + k), inventoryItemId: s.id, changeType, quantityDelta, reason, performedById: admin ? admin.id : null, createdAt: new Date(now - daysAgo * DAY - int(1, 8) * 3600000),
    });
    return [
      row(1, 'RESTOCK', s.quantity + spent, "Yetkazib beruvchidan qabul qilindi", int(25, 40)),
      ...used.map((n, k) => row(k + 2, 'USAGE', -n, 'Qabulda ishlatildi', 18 - k * 7)),
    ];
  });
  await insert(prisma.inventoryItem, stock);
  await insert(prisma.inventoryMovement, moves);

  await insert(
    prisma.lead,
    C.LEADS.map(([fullName, message, source, status, daysAgo, internalNotes], i) => ({
      id: id('lead', i + 1), fullName, message, source, status, internalNotes,
      phone: `+99890000${String(int(1000, 9999))}`,
      assignedToId: status === 'NEW' || !admin ? null : admin.id,
      followUpDate: status === 'CONTACTED' ? new Date(today + 2 * DAY + 10 * 3600000) : null,
      createdAt: new Date(now - daysAgo * DAY - int(20, 300) * MIN),
    })),
  );

  const reviewRow = (status) => ([authorName, rating, text, daysAgo], i) => ({
    id: id(`review-${status.toLowerCase()}`, i + 1), authorName, rating, text, status, consentDisplayName: true, createdAt: new Date(now - daysAgo * DAY - int(1, 9) * 3600000),
  });
  await insert(prisma.review, [...C.REVIEWS.map(reviewRow('APPROVED')), ...C.PENDING_REVIEWS.map(reviewRow('PENDING'))]);

  await insert(prisma.auditLog, audit.filter((a) => a.createdAt.getTime() <= now).map((a, i) => ({ id: id('audit', i + 1), ...a })));

  const net = payments.reduce((s, p) => s + (p.isRefund ? -p.amount : p.amount), 0);
  console.log(`Demo data loaded (${dayKey(now)}): ${patients.length} patients, ${appointments.length} visits, ${payments.length} payments (${Math.round(net / 1e6)} mln so'm), ${plans.length} plans, ${shifts.length} cash shifts.`);
}

main()
  .catch((e) => {
    console.error('Demo data failed:', e.message);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
