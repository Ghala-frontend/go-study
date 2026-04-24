/**
 * 1. دالة حفظ الكورسات (saveAndGo)
 * تُستدعى عند الضغط على زر "Confirm & Proceed to Checkout"
 */
function saveAndGo() {
  // إنشاء مصفوفة (Array) لتخزين الكورسات التي سيختارها الطالب
  let selected = [];

  // البحث عن جميع مربعات الاختيار في الصفحة التي تحمل كلاس "course-sel"
  let boxes = document.querySelectorAll(".course-sel");

  // المرور على كل مربع اختيار للتأكد هل هو "مؤشر عليه" أم لا
  boxes.forEach((box) => {
    if (box.checked) {
      // إذا كان مختاراً، نأخذ اسمه من "data-name" وسعره من "value" ونضيفه للمصفوفة
      selected.push({
        name: box.getAttribute("data-name"),
        price: parseInt(box.value), // تحويل السعر من نص إلى رقم ليسهل جمعه لاحقاً
      });
    }
  });

  // التحقق: إذا كانت المصفوفة فارغة، نظهر تنبيه للمستخدم
  if (selected.length === 0) {
    alert("Please select at least one course before checking out!");
    return; // إيقاف الدالة هنا وعدم الانتقال للصفحة التالية
  }

  // حفظ قائمة الكورسات في ذاكرة المتصفح (localStorage) باسم "finalSelection"
  // نستخدم JSON.stringify لتحويل القائمة إلى نص ليتمكن المتصفح من تخزينها
  localStorage.setItem("finalSelection", JSON.stringify(selected));

  // الانتقال تلقائياً إلى صفحة التسجيل وعرض الفاتورة
  window.location.href = "enrollment.html";
}

/**
 * 2. دالة عرض ملخص الفاتورة (loadSummary)
 * تُستدعى تلقائياً عند تحميل صفحة enrollment.html
 */
function loadSummary() {
  // جلب البيانات المخزنة من ذاكرة المتصفح، وإذا كانت فارغة نضع مصفوفة فارغة []
  let data = JSON.parse(localStorage.getItem("finalSelection")) || [];

  // تحديد العناصر في الـ HTML التي سنعرض فيها النتائج
  let area = document.getElementById("summaryArea");
  let totalDisplay = document.getElementById("totalPrice");

  let total = 0; // متغير لتخزين المجموع النهائي

  // مسح أي محتوى سابق داخل منطقة العرض
  area.innerHTML = "";

  // المرور على كل كورس في البيانات المسترجعة وعرضه
  data.forEach((item) => {
    // إضافة فقرة <p> لكل كورس تحتوي على اسمه وسعره
    area.innerHTML += `<p> <strong>${item.name}</strong>: ${item.price} SAR</p>`;

    // إضافة سعر الكورس الحالي إلى المجموع الكلي
    total += item.price;
  });

  // عرض المجموع النهائي في المكان المخصص له (totalPrice)
  totalDisplay.innerText = total;
}
