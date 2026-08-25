// =====================================================
// RENALIS — DASHBOARD HEMODIALISIS
// DATA 100% SINTETIS
// 20 PASIEN + 6 MESIN HD
// =====================================================


// =====================================================
// 1. DATA MESIN HD
// =====================================================

const machines = [

  {
    id: "HD-01",
    status: "Aktif",
    catatan: "Siap digunakan"
  },

  {
    id: "HD-02",
    status: "Aktif",
    catatan: "Siap digunakan"
  },

  {
    id: "HD-03",
    status: "Maintenance",
    catatan: "Kalibrasi sampai 13.00"
  },

  {
    id: "HD-04",
    status: "Aktif",
    catatan: "Siap digunakan"
  },

  {
    id: "HD-05",
    status: "Aktif",
    catatan: "Siap digunakan"
  },

  {
    id: "HD-06",
    status: "Aktif",
    catatan: "Siap digunakan"
  }

];


// =====================================================
// 2. DATA 20 PASIEN
// =====================================================

const schedules = [

  // =========================
  // SESI PAGI — 10 PASIEN
  // =========================

  {
    patient: "P001",
    session: "Pagi",
    machine: "HD-01",
    start: "07:00",
    end: "11:00",
    status: "Selesai",
    note: "-"
  },

  {
    patient: "P002",
    session: "Pagi",
    machine: "HD-02",
    start: "07:00",
    end: "11:00",
    status: "Berlangsung",
    note: "Monitoring rutin"
  },

  {
    patient: "P003",
    session: "Pagi",
    machine: "HD-04",
    start: "07:00",
    end: "11:00",
    status: "Terlambat",
    note: "Datang 25 menit terlambat"
  },

  {
    patient: "P004",
    session: "Pagi",
    machine: "HD-05",
    start: "07:00",
    end: "11:00",
    status: "Selesai",
    note: "-"
  },

  {
    patient: "P005",
    session: "Pagi",
    machine: "HD-06",
    start: "07:00",
    end: "11:00",
    status: "Menunggu",
    note: "Menunggu asesmen pra-HD"
  },

  {
    patient: "P006",
    session: "Pagi",
    machine: "HD-03",
    start: "07:00",
    end: "11:00",
    status: "Batal",
    note: "Mesin maintenance"
  },

  {
    patient: "P007",
    session: "Pagi",
    machine: "HD-01",
    start: "07:00",
    end: "11:00",
    status: "Terjadwal",
    note: "Slot tambahan"
  },

  {
    patient: "P008",
    session: "Pagi",
    machine: "HD-02",
    start: "07:00",
    end: "11:00",
    status: "Terjadwal",
    note: "-"
  },

  {
    patient: "P009",
    session: "Pagi",
    machine: "HD-04",
    start: "07:00",
    end: "11:00",
    status: "Terjadwal",
    note: "-"
  },

  {
    patient: "P010",
    session: "Pagi",
    machine: "HD-05",
    start: "07:00",
    end: "11:00",
    status: "Menunggu",
    note: "Menunggu verifikasi"
  },


  // =========================
  // SESI SIANG — 10 PASIEN
  // =========================

  {
    patient: "P011",
    session: "Siang",
    machine: "HD-01",
    start: "12:00",
    end: "16:00",
    status: "Terjadwal",
    note: "-"
  },

  {
    patient: "P012",
    session: "Siang",
    machine: "HD-02",
    start: "12:00",
    end: "16:00",
    status: "Terjadwal",
    note: "-"
  },

  {
    patient: "P013",
    session: "Siang",
    machine: "HD-03",
    start: "13:00",
    end: "17:00",
    status: "Terjadwal",
    note: "Setelah maintenance"
  },

  {
    patient: "P014",
    session: "Siang",
    machine: "HD-04",
    start: "12:00",
    end: "16:00",
    status: "Menunggu",
    note: "-"
  },

  {
    patient: "P015",
    session: "Siang",
    machine: "HD-05",
    start: "12:00",
    end: "16:00",
    status: "Terjadwal",
    note: "-"
  },

  {
    patient: "P016",
    session: "Siang",
    machine: "HD-06",
    start: "12:00",
    end: "16:00",
    status: "Terjadwal",
    note: "-"
  },

  {
    patient: "P017",
    session: "Siang",
    machine: "HD-01",
    start: "12:00",
    end: "16:00",
    status: "Batal",
    note: "Konfirmasi pembatalan"
  },

  {
    patient: "P018",
    session: "Siang",
    machine: "HD-05",
    start: "12:00",
    end: "16:00",
    status: "Terlambat",
    note: "Belum hadir"
  },

  {
    patient: "P019",
    session: "Siang",
    machine: "HD-06",
    start: "12:00",
    end: "16:00",
    status: "Berlangsung",
    note: "Monitoring tekanan darah"
  },

  {
    patient: "P020",
    session: "Siang",
    machine: "HD-04",
    start: "12:00",
    end: "16:00",
    status: "Terjadwal",
    note: "Slot tambahan"
  }

];


// =====================================================
// 3. KONFIGURASI
// =====================================================

const SESSION_CAPACITY = 10;

let riskOnly = false;


// =====================================================
// 4. AMBIL ELEMENT HTML
// =====================================================

const scheduleBody =
  document.getElementById("scheduleBody");

const filterSession =
  document.getElementById("filterSession");

const filterStatus =
  document.getElementById("filterStatus");

const filterMachine =
  document.getElementById("filterMachine");

const searchPatient =
  document.getElementById("searchPatient");

const warningArea =
  document.getElementById("warningArea");

const machineGrid =
  document.getElementById("machineGrid");

const resetBtn =
  document.getElementById("resetBtn");

const riskBtn =
  document.getElementById("riskBtn");

const riskModeLabel =
  document.getElementById("riskModeLabel");

const alertStrip =
  document.getElementById("peringatan");


// =====================================================
// 5. TANGGAL
// =====================================================

document.getElementById("currentDate").textContent =
  new Intl.DateTimeFormat(
    "id-ID",
    {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric"
    }
  ).format(new Date());


// =====================================================
// 6. DROPDOWN MESIN
// =====================================================

machines.forEach(machine => {

  const option =
    document.createElement("option");

  option.value = machine.id;

  option.textContent = machine.id;

  filterMachine.appendChild(option);

});


// =====================================================
// 7. CLASS STATUS
// =====================================================

function badgeClass(status) {

  return (
    "badge-" +
    status
      .toLowerCase()
      .replaceAll(" ", "-")
  );

}


// =====================================================
// 8. CEK APAKAH DATA BERISIKO
// =====================================================

function isRisk(item) {

  return (

    item.status === "Terlambat" ||

    item.status === "Menunggu" ||

    item.status === "Batal" ||

    item.machine === "HD-03"

  );

}


// =====================================================
// 9. RENDER TABEL
// =====================================================

function renderSchedule() {

  const sessionValue =
    filterSession.value;

  const statusValue =
    filterStatus.value;

  const machineValue =
    filterMachine.value;

  const keyword =
    searchPatient.value
      .trim()
      .toUpperCase();


  const filtered =
    schedules.filter(item => {

      const sessionMatch =
        sessionValue === "Semua" ||
        item.session === sessionValue;


      const statusMatch =
        statusValue === "Semua" ||
        item.status === statusValue;


      const machineMatch =
        machineValue === "Semua" ||
        item.machine === machineValue;


      const patientMatch =
        item.patient.includes(keyword);


      const riskMatch =
        !riskOnly ||
        isRisk(item);


      return (
        sessionMatch &&
        statusMatch &&
        machineMatch &&
        patientMatch &&
        riskMatch
      );

    });


  // JUMLAH DATA
  document.getElementById(
    "visibleCount"
  ).textContent =
    filtered.length;


  // LABEL RISK WATCH
  if (riskOnly) {

    riskModeLabel.textContent =
      `Risk Watch aktif • ${filtered.length} jadwal perlu perhatian`;

    riskModeLabel.classList.add("active");

    alertStrip.classList.add("risk-active");

  } else {

    riskModeLabel.textContent =
      "Menampilkan semua jadwal";

    riskModeLabel.classList.remove("active");

    alertStrip.classList.remove("risk-active");

  }


  // KALAU TIDAK ADA DATA
  if (filtered.length === 0) {

    scheduleBody.innerHTML = `
      <tr>
        <td colspan="8" class="empty-row">
          Tidak ada data yang sesuai filter.
        </td>
      </tr>
    `;

    return;

  }


  // RENDER DATA
  scheduleBody.innerHTML =
    filtered.map((item, index) => {

      return `

        <tr class="${isRisk(item) ? "risk-row" : ""}">

          <td>${index + 1}</td>

          <td>
            <strong>${item.patient}</strong>
          </td>

          <td>
            ${item.session}
          </td>

          <td>
            ${item.machine}
          </td>

          <td>
            ${item.start}
          </td>

          <td>
            ${item.end}
          </td>

          <td>
            <span class="badge ${badgeClass(item.status)}">
              ${item.status}
            </span>
          </td>

          <td>
            ${item.note}
          </td>

        </tr>

      `;

    }).join("");

}


// =====================================================
// 10. SUMMARY
// =====================================================

function renderSummary() {

  function countStatus(status) {

    return schedules.filter(
      item => item.status === status
    ).length;

  }


  document.getElementById(
    "countTotal"
  ).textContent =
    schedules.length;


  document.getElementById(
    "countSelesai"
  ).textContent =
    countStatus("Selesai");


  document.getElementById(
    "countBerlangsung"
  ).textContent =
    countStatus("Berlangsung");


  document.getElementById(
    "countMenunggu"
  ).textContent =
    countStatus("Menunggu");


  document.getElementById(
    "countTerlambat"
  ).textContent =
    countStatus("Terlambat");


  document.getElementById(
    "countBatal"
  ).textContent =
    countStatus("Batal");

}


// =====================================================
// 11. SESI PAGI & SIANG
// =====================================================

function renderSessionIndicators() {

  const pagi =
    schedules.filter(
      item => item.session === "Pagi"
    );


  const siang =
    schedules.filter(
      item => item.session === "Siang"
    );


  // PAGI
  const pagiActive =
    pagi.filter(
      item => item.status !== "Batal"
    ).length;


  const pagiPercentage =
    Math.min(
      (pagiActive / SESSION_CAPACITY) * 100,
      100
    );


  document.getElementById(
    "pagiCount"
  ).textContent =
    pagiActive;


  document.getElementById(
    "pagiText"
  ).textContent =
    `${pagiActive} / ${SESSION_CAPACITY} kapasitas`;


  document.getElementById(
    "pagiBar"
  ).style.width =
    `${pagiPercentage}%`;


  // SIANG
  const siangActive =
    siang.filter(
      item => item.status !== "Batal"
    ).length;


  const siangPercentage =
    Math.min(
      (siangActive / SESSION_CAPACITY) * 100,
      100
    );


  document.getElementById(
    "siangCount"
  ).textContent =
    siangActive;


  document.getElementById(
    "siangText"
  ).textContent =
    `${siangActive} / ${SESSION_CAPACITY} kapasitas`;


  document.getElementById(
    "siangBar"
  ).style.width =
    `${siangPercentage}%`;

}


// =====================================================
// 12. MESIN HD
// =====================================================

function renderMachines() {

  machineGrid.innerHTML =
    machines.map(machine => {

      const className =
        machine.status === "Maintenance"
          ? "maintenance"
          : "available";


      return `

        <div class="machine-card ${className}">

          <strong>
            ${machine.id}
          </strong>

          <div>
            ${machine.status}
          </div>

          <small>
            ${machine.catatan}
          </small>

        </div>

      `;

    }).join("");

}


// =====================================================
// 13. DETEKSI BENTROK
// =====================================================

function findConflicts() {

  const conflicts = [];


  for (
    let i = 0;
    i < schedules.length;
    i++
  ) {

    for (
      let j = i + 1;
      j < schedules.length;
      j++
    ) {

      const a = schedules[i];

      const b = schedules[j];


      const sameMachine =
        a.machine === b.machine;


      const sameSession =
        a.session === b.session;


      const sameTime =
        a.start === b.start &&
        a.end === b.end;


      const bothActive =
        a.status !== "Batal" &&
        b.status !== "Batal";


      if (
        sameMachine &&
        sameSession &&
        sameTime &&
        bothActive
      ) {

        conflicts.push(
          `${a.machine}: ${a.patient} dan ${b.patient}`
        );

      }

    }

  }


  return conflicts;

}


// =====================================================
// 14. PERINGATAN
// =====================================================

function renderWarnings() {

  const warnings = [];


  // MAINTENANCE
  const maintenance =
    machines.filter(
      machine =>
        machine.status === "Maintenance"
    );


  if (maintenance.length > 0) {

    warnings.push({

      type: "danger",

      title: "Mesin perlu perhatian",

      text:
        `${maintenance.map(
          m => m.id
        ).join(", ")} sedang maintenance.`

    });

  }


  // KONFLIK
  const conflicts =
    findConflicts();


  if (conflicts.length > 0) {

    warnings.push({

      type: "danger",

      title: "Potensi jadwal bentrok",

      text:
        conflicts.join(" • ")

    });

  }


  // TERLAMBAT
  const late =
    schedules.filter(
      item =>
        item.status === "Terlambat"
    );


  if (late.length > 0) {

    warnings.push({

      type: "warning",

      title: "Pasien terlambat",

      text:
        `${late.map(
          item => item.patient
        ).join(", ")} perlu dikonfirmasi.`

    });

  }


  // MENUNGGU
  const waiting =
    schedules.filter(
      item =>
        item.status === "Menunggu"
    );


  if (waiting.length > 0) {

    warnings.push({

      type: "warning",

      title: "Pasien menunggu",

      text:
        `${waiting.length} pasien menunggu tindakan/asesmen.`

    });

  }


  // RENDER
  if (warnings.length === 0) {

    warningArea.innerHTML = `

      <div class="warning-card success">

        <strong>
          Jadwal aman
        </strong>

        <span>
          Tidak ada risiko yang terdeteksi.
        </span>

      </div>

    `;

    return;

  }


  warningArea.innerHTML =
    warnings.map(item => {

      return `

        <div class="warning-card ${item.type}">

          <strong>
            ${item.title}
          </strong>

          <span>
            ${item.text}
          </span>

        </div>

      `;

    }).join("");

}


// =====================================================
// 15. EVENT FILTER
// =====================================================

filterSession.addEventListener(
  "change",
  renderSchedule
);


filterStatus.addEventListener(
  "change",
  renderSchedule
);


filterMachine.addEventListener(
  "change",
  renderSchedule
);


searchPatient.addEventListener(
  "input",
  renderSchedule
);


// =====================================================
// 16. TOMBOL RESET
// =====================================================

resetBtn.addEventListener(
  "click",
  function () {

    filterSession.value = "Semua";

    filterStatus.value = "Semua";

    filterMachine.value = "Semua";

    searchPatient.value = "";

    riskOnly = false;


    riskBtn.classList.remove("on");

    riskBtn.setAttribute(
      "aria-pressed",
      "false"
    );


    riskBtn.textContent =
      "Fokus Risiko: OFF";


    renderSchedule();

  }
);


// =====================================================
// 17. RISK WATCH
// =====================================================

riskBtn.addEventListener(
  "click",
  function () {

    riskOnly = !riskOnly;


    if (riskOnly) {

      riskBtn.classList.add("on");

      riskBtn.setAttribute(
        "aria-pressed",
        "true"
      );

      riskBtn.textContent =
        "Fokus Risiko: ON";

    } else {

      riskBtn.classList.remove("on");

      riskBtn.setAttribute(
        "aria-pressed",
        "false"
      );

      riskBtn.textContent =
        "Fokus Risiko: OFF";

    }


    renderSchedule();

  }
);


// =====================================================
// 18. JALANKAN DASHBOARD
// =====================================================

function initDashboard() {

  renderSummary();

  renderSessionIndicators();

  renderMachines();

  renderWarnings();

  renderSchedule();

}


// JALANKAN
initDashboard();