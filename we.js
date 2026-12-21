
function openPopup(id) {
    const popup = document.getElementById(id);

    if (popup) {
        popup.classList.add("active");
        document.body.style.overflow = "hidden";
    }
}

function closePopup(id) {
    const popup = document.getElementById(id);

    if (popup) {
        popup.classList.remove("active");
        document.body.style.overflow = "";
    }
}

// قائمة التلاميذ
const students = [
    "أحمد زكرياء عرعار",
    "بالة صالح إسحاق",
    "بيدة عبد الرحمان",
    "بن علجية إسلام",
    "بن فليس ياسر",
    "بوعكار محمد الطاهر",
    "حاتم لمباركية",
    "زواوي محمد صبري",
    "شيحا أنس",
    "عبد الصمد محمد خليفة",
    "عموري رافي",
    "قليل محمد إياد",
    "قليل محي الدين د",
    "قليعة محمد هيثم",
    "محمد لمباركية",
    "يحي باي أصيل"
];

// إنجازات التلاميذ
const studentAchievements = {
    "حاتم لمباركية": [
        {
            title: "التميز في الفيزياء",
            score: "19/20",
            description: "تحقيق علامة 19/20 في الفرض والامتحان.",
            year: "2026-2027"
        }
    ],

    "قليعة محمد هيثم": [
        {
            title: "الأول في الفيزياء",
            score: "المركز الأول",
            description: "الحصول على المرتبة الأولى في امتحان الفيزياء.",
            year: "2026-2027"
        }
    ],

    "بن علجية إسلام": [
        {
            title: "صاحب أعلى معدل",
            score: "الأعلى في القسم",
            description: "تحقيق أعلى معدل في القسم.",
            year: "2026-2027"
        }
    ],

    "محمد لمباركية": [
        {
            title: "التفوق في الرياضيات",
            score: "19/20",
            description: "صاحب أعلى نقطة في الرياضيات.",
            year: "2026-2027"
        }
    ],

    "بن فليس ياسر": [
        {
            title: "أعلى نقطة في الاختبار",
            score: "17/20",
            description: "تحقيق أعلى نقطة في الاختبار.",
            year: "2026-2027"
        }
    ],

    "بوعكار محمد الطاهر": [
        {
            title: "التفوق في الفرنسية",
            score: "أعلى نقطة",
            description: "الحصول على أعلى نقطة في فرض اللغة الفرنسية.",
            year: "2026-2027"
        }
    ],

    "بيدة عبد الرحمان": [
        {
            title: "التفاعل والمشاركة",
            score: "الأكثر مشاركة",
            description: "من أكثر التلاميذ مشاركة في القسم.",
            year: "2026-2027"
        }
    ],

    "بالة صالح إسحاق": [
        {
            title: "التفاعل والمشاركة",
            score: "الأكثر مشاركة",
            description: "من أكثر التلاميذ مشاركة في القسم.",
            year: "2026-2027"
        }
    ],

    "عموري رافي": [
        {
            title: "النشاط في الرياضيات",
            score: "الأكثر مشاركة",
            description: "أكثر التلاميذ مشاركة في مادة الرياضيات.",
            year: "2026-2027"
        }
    ],

    "عبد الصمد محمد خليفة": [
        {
            title: "الهدوء والانضباط",
            score: "أكثر تلميذ هدوءاً",
            description: "يتميز بالهدوء داخل القسم.",
            year: "2026-2027"
        }
    ],

    "أحمد زكرياء عرعار": [
        {
            title: "الهدوء والانضباط",
            score: "أكثر تلميذ هدوءاً",
            description: "يتميز بالهدوء داخل القسم.",
            year: "2026-2027"
        }
    ],

    "قليل محمد إياد": [
        {
            title: "المشاركة في الإعلام الآلي",
            score: "الأكثر مشاركة",
            description: "من أكثر التلاميذ مشاركة في مادة الإعلام الآلي.",
            year: "2026-2027"
        }
    ],

    "قليل محي الدين د": [
        {
            title: "المشاركة في الإعلام الآلي",
            score: "الأكثر مشاركة",
            description: "من أكثر التلاميذ مشاركة في مادة الإعلام الآلي.",
            year: "2026-2027"
        }
    ],

    "شيحا أنس": [
        {
            title: "العمل التطوعي",
            score: "الأكثر مشاركة",
            description: "من أكثر التلاميذ مشاركة في الأعمال التطوعية.",
            year: "2026-2027"
        }
    ],

    "يحي باي أصيل": [
        {
            title: "العمل التطوعي",
            score: "الأكثر مشاركة",
            description: "من أكثر التلاميذ مشاركة في الأعمال التطوعية.",
            year: "2026-2027"
        }
    ],

    "زواوي محمد صبري": [
        {
            title: "العمل التطوعي",
            score: "الأكثر مشاركة",
            description: "من أكثر التلاميذ مشاركة في الأعمال التطوعية.",
            year: "2026-2027"
        }
    ]
};

// عرض قائمة التلاميذ
const studentsList = document.getElementById("students-list");

if (studentsList) {
    studentsList.innerHTML = students.map((name, index) => `
        <button class="student-item"
            onclick="showStudentCard(${index})">
            ${name}
        </button>
    `).join("");
}

// عرض بطاقة التلميذ
function showStudentCard(index) {
    const card = document.getElementById("student-card");
    const list = document.getElementById("students-list");

    if (!card || !list || !students[index]) return;

    list.style.display = "none";
    card.hidden = false;

    const name = students[index];
    const isOwner = name === "حاتم لمباركية";
    const achievements = studentAchievements[name] || [];

    card.innerHTML = `
        <div class="student-card-header">

            <img
                src="user.png"
                alt="صورة التلميذ"
                class="${isOwner ? "owner-avatar" : ""}"
            >

            <h3>${name}</h3>

            ${isOwner ? `
                <span class="owner-label">مالك الموقع</span>
            ` : ""}

            <p>تلميذ في القسم 3MS10</p>
        </div>

        <div class="student-card-info">

            <h4>المعلومات الشخصية</h4>

            <div class="student-info-item">
                الاسم الكامل: ${name}
            </div>

            <div class="student-info-item">
                القسم: 3MS10
            </div>

            <h4>الإنجازات</h4>

            ${
                achievements.length > 0
                ? achievements.map(item => `
                    <div class="student-info-item">
                        <strong>${item.title}</strong>
                        <h3>${item.score}</h3>
                        <p>${item.description}</p>
                        <small>السنة الدراسية: ${item.year}</small>
                    </div>
                `).join("")
                : `
                    <div class="student-info-item">
                        لا توجد أي إنجازات تستحق الذكر.
                    </div>
                `
            }

            <button onclick="closeStudentCard()">
                العودة إلى الأفراد
            </button>

        </div>
    `;
}

// العودة إلى قائمة التلاميذ
function closeStudentCard() {
    const card = document.getElementById("student-card");
    const list = document.getElementById("students-list");

    if (!card || !list) return;

    card.hidden = true;
    card.innerHTML = "";

    list.style.display = "grid";
}
