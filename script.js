const toggleBtn = document.getElementById('theme-toggle');

toggleBtn.addEventListener('click', () => {
    // إضافة أو إزالة كلاس dark-mode من الـ body
    document.body.classList.toggle('dark-mode');
    
    // تغيير نص الزر بناءً على الوضع الحالي
    if (document.body.classList.contains('dark-mode')) {
        toggleBtn.textContent = 'الوضع النهاري';
    } else {
        toggleBtn.textContent = 'الوضع الليلي';
    }
});