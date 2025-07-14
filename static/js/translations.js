const translations = {
    ar: {
        // Navigation
        'admin': 'لوحة التحكم',
        'hospitals': 'المستشفيات',
        'doctors': 'الأطباء',
        'payments': 'المدفوعات',
        'ads': 'الإعلانات',
        'my_profile': 'الملف الشخصي',
        'users': 'المستخدمون',
        'login': 'تسجيل الدخول',
        'register': 'التسجيل',
        'logout': 'تسجيل الخروج',
        'otp_login': 'تسجيل الدخول عبر OTP',
        
        // Theme
        'dark_mode': 'الوضع المظلم',
        'light_mode': 'الوضع الفاتح',
        'theme_toggle': 'تغيير المظهر',
        
        // Language
        'language': 'اللغة',
        'arabic': 'العربية',
        'english': 'English',
        
        // Hospital Pages
        'hospital_management': 'إدارة المستشفيات والعيادات',
        'add_hospital': 'إضافة مستشفى',
        'edit_hospital': 'تعديل المستشفى',
        'hospital_details': 'تفاصيل المستشفى',
        'hospital_list': 'قائمة المستشفيات',
        'search_hospital': 'ابحث عن مستشفى أو موقع...',
        
        // Doctor Pages
        'search_doctors': 'ابحث عن طبيب...',
        'all_specialties': 'جميع التخصصات',
        'cardiology': 'أمراض القلب',
        'neurology': 'الأعصاب',
        'pediatrics': 'طب الأطفال',
        'orthopedics': 'العظام',
        'dermatology': 'الجلدية',
        'ophthalmology': 'العيون',
        'dentistry': 'طب الأسنان',
        'psychiatry': 'الطب النفسي',
        'years_exp': 'سنوات الخبرة',
        'patients': 'المرضى',
        'rating': 'التقييم',
        'reviews': 'التقييمات',
        'book_appointment': 'حجز موعد',
        'view_profile': 'عرض الملف',
        'no_doctors': 'لا يوجد أطباء متاحين',
        'doctor_details': 'تفاصيل الطبيب',
        'working_hours': 'ساعات العمل',
        'education': 'التعليم',
        'experience': 'الخبرة',
        'certifications': 'الشهادات',
        'languages': 'اللغات',
        'insurance': 'التأمين',
        'consultation_fee': 'رسوم الاستشارة',
        'available_slots': 'المواعيد المتاحة',
        'book_now': 'احجز الآن',
        'morning': 'صباحاً',
        'afternoon': 'مساءً',
        'evening': 'ليلاً',
        'doctor_list': 'قائمة الأطباء',
        'specialization': 'التخصص',
        'hospital': 'المستشفى',
        'update_schedule': 'تحديث المواعيد',
        'login_to_book': 'تسجيل الدخول لحجز موعد',
        
        // Table Headers
        'name': 'الاسم',
        'location': 'الموقع',
        'contact': 'رقم الاتصال',
        'departments': 'الأقسام',
        'created_at': 'تاريخ الإنشاء',
        'actions': 'الإجراءات',
        
        // Buttons
        'save': 'حفظ',
        'cancel': 'إلغاء',
        'edit': 'تعديل',
        'delete': 'حذف',
        'view': 'عرض',
        'search': 'بحث',
        'back': 'عودة',
        
        // Messages
        'no_hospitals': 'لا توجد مستشفيات متاحة.',
        'confirm_delete': 'هل أنت متأكد من حذف هذا العنصر؟',
        'success_save': 'تم الحفظ بنجاح',
        'error_save': 'حدث خطأ أثناء الحفظ',
        
        // Form Labels
        'hospital_name': 'اسم المستشفى',
        'hospital_location': 'موقع المستشفى',
        'hospital_contact': 'رقم الاتصال',
        'hospital_departments': 'الأقسام',
        'hospital_description': 'وصف المستشفى',
        
        // Logout
        'confirm_logout': 'تأكيد تسجيل الخروج',
        'logout_message': 'هل أنت متأكد من تسجيل الخروج؟',
        'confirm': 'تأكيد',
        'cancel': 'إلغاء',
        'logging_out': 'جاري تسجيل الخروج...',
        
        // Authentication
        'username': 'اسم المستخدم',
        'password': 'كلمة المرور',
        'enter_username': 'أدخل اسم المستخدم',
        'enter_password': 'أدخل كلمة المرور',
        'remember_me': 'تذكرني',
        'invalid_credentials': 'اسم المستخدم أو كلمة المرور غير صحيحة',
        'login_with_otp': 'تسجيل الدخول برمز OTP',
        'no_account': 'ليس لديك حساب؟ سجل الآن',
        'or': 'أو',
        
        // Welcome Message
        'welcome_message': 'يرجى تسجيل الدخول للوصول إلى جميع الميزات',
        
        // Profile Page
        'personal_info': 'المعلومات الشخصية',
        'profile_picture': 'الصورة الشخصية',
        'change_password': 'تغيير كلمة المرور',
        'first_name': 'الاسم الأول',
        'last_name': 'اسم العائلة',
        'email': 'البريد الإلكتروني',
        'phone': 'رقم الهاتف',
        'avatar': 'الصورة الشخصية',
        'current_password': 'كلمة المرور الحالية',
        'new_password': 'كلمة المرور الجديدة',
        'confirm_password': 'تأكيد كلمة المرور',
        'save_changes': 'حفظ التغييرات',
        'profile_error': 'يرجى تصحيح الأخطاء أدناه',
        'enter_first_name': 'أدخل الاسم الأول',
        'enter_last_name': 'أدخل اسم العائلة',
        'enter_email': 'أدخل البريد الإلكتروني',
        'enter_phone': 'أدخل رقم الهاتف',
        'enter_current_password': 'أدخل كلمة المرور الحالية',
        'enter_new_password': 'أدخل كلمة المرور الجديدة',
        'confirm_new_password': 'أكد كلمة المرور الجديدة',
        'search_placeholder': 'بحث...',
        
        // Common UI Elements
        'loading': 'جاري التحميل...',
        'error_occurred': 'حدث خطأ',
        'try_again': 'حاول مرة أخرى',
        'success': 'تم بنجاح',
        'warning': 'تحذير',
        'info': 'معلومات',
        'close': 'إغلاق',
        'yes': 'نعم',
        'no': 'لا',
        'select_option': 'اختر...',
        'required_field': 'هذا الحقل مطلوب',
        'invalid_email': 'البريد الإلكتروني غير صحيح',
        'invalid_phone': 'رقم الهاتف غير صحيح',
        'password_mismatch': 'كلمات المرور غير متطابقة',
        'password_requirements': 'يجب أن تحتوي كلمة المرور على 8 أحرف على الأقل',
        'session_expired': 'انتهت الجلسة، يرجى تسجيل الدخول مرة أخرى',
        
        // Pagination
        'previous': 'السابق',
        'next': 'التالي',
        'page': 'صفحة',
        'of': 'من',
        
        // Filters
        'filter': 'تصفية',
        'clear_filters': 'مسح التصفية',
        'sort_by': 'ترتيب حسب',
        'ascending': 'تصاعدي',
        'descending': 'تنازلي',
        
        // Time
        'today': 'اليوم',
        'yesterday': 'أمس',
        'tomorrow': 'غداً',
        'days_ago': 'منذ {days} أيام',
        
        // Search
        'no_results': 'لا توجد نتائج',
        'search_results': 'نتائج البحث',
        
        // Welcome Page
        'welcome_to_medicare': 'Welcome to MediCare',
        'welcome_to': 'Welcome to',
        'medicare': 'MediCare',
        'trusted_platform': 'Your trusted platform for booking medical appointments with the best doctors and hospitals.',
        'find_hospitals': 'Find Hospitals',
        'why_choose_medicare': 'Why Choose MediCare?',
        'expert_doctors': 'Expert Doctors',
        'connect_professionals': 'Connect with qualified and experienced medical professionals.',
        'easy_booking': 'Easy Booking',
        'book_quickly': 'Book appointments quickly and easily with just a few clicks.',
        'secure_private': 'Secure & Private',
        'health_protected': 'Your health information is protected with the highest security standards.',
        'switch_language': 'Switch Language',
        'toggle_theme': 'Toggle Theme',
        'home': 'Home',
        'menu': 'Menu',
        'medical_booking_system': 'Medical Booking System',
    },
    en: {
        // Navigation
        'admin': 'Admin Panel',
        'hospitals': 'Hospitals',
        'doctors': 'Doctors',
        'payments': 'Payments',
        'ads': 'Advertisements',
        'my_profile': 'My Profile',
        'users': 'Users',
        'login': 'Login',
        'register': 'Register',
        'logout': 'Logout',
        'otp_login': 'OTP Login',
        
        // Theme
        'dark_mode': 'Dark Mode',
        'light_mode': 'Light Mode',
        'theme_toggle': 'Toggle Theme',
        
        // Language
        'language': 'Language',
        'arabic': 'Arabic',
        'english': 'English',
        
        // Hospital Pages
        'hospital_management': 'Hospital Management',
        'add_hospital': 'Add Hospital',
        'edit_hospital': 'Edit Hospital',
        'hospital_details': 'Hospital Details',
        'hospital_list': 'Hospitals List',
        'search_hospital': 'Search for hospital or location...',
        
        // Doctor Pages
        'search_doctors': 'Search for doctors...',
        'all_specialties': 'All Specialties',
        'cardiology': 'Cardiology',
        'neurology': 'Neurology',
        'pediatrics': 'Pediatrics',
        'orthopedics': 'Orthopedics',
        'dermatology': 'Dermatology',
        'ophthalmology': 'Ophthalmology',
        'dentistry': 'Dentistry',
        'psychiatry': 'Psychiatry',
        'years_exp': 'Years Exp.',
        'patients': 'Patients',
        'rating': 'Rating',
        'reviews': 'Reviews',
        'book_appointment': 'Book Appointment',
        'view_profile': 'View Profile',
        'no_doctors': 'No doctors available',
        'doctor_details': 'Doctor Details',
        'working_hours': 'Working Hours',
        'education': 'Education',
        'experience': 'Experience',
        'certifications': 'Certifications',
        'languages': 'Languages',
        'insurance': 'Insurance',
        'consultation_fee': 'Consultation Fee',
        'available_slots': 'Available Slots',
        'book_now': 'Book Now',
        'morning': 'Morning',
        'afternoon': 'Afternoon',
        'evening': 'Evening',
        'doctor_list': 'Doctors List',
        'specialization': 'Specialization',
        'hospital': 'Hospital',
        'update_schedule': 'Update Schedule',
        'login_to_book': 'Login to Book',
        
        // Table Headers
        'name': 'Name',
        'location': 'Location',
        'contact': 'Contact',
        'departments': 'Departments',
        'created_at': 'Created At',
        'actions': 'Actions',
        
        // Buttons
        'save': 'Save',
        'cancel': 'Cancel',
        'edit': 'Edit',
        'delete': 'Delete',
        'view': 'View',
        'search': 'Search',
        'back': 'Back',
        
        // Messages
        'no_hospitals': 'No hospitals available.',
        'confirm_delete': 'Are you sure you want to delete this item?',
        'success_save': 'Saved successfully',
        'error_save': 'Error occurred while saving',
        
        // Form Labels
        'hospital_name': 'Hospital Name',
        'hospital_location': 'Hospital Location',
        'hospital_contact': 'Contact Number',
        'hospital_departments': 'Departments',
        'hospital_description': 'Hospital Description',
        
        // Logout
        'confirm_logout': 'Confirm Logout',
        'logout_message': 'Are you sure you want to logout?',
        'confirm': 'Confirm',
        'cancel': 'Cancel',
        'logging_out': 'Logging out...',
        
        // Authentication
        'username': 'Username',
        'password': 'Password',
        'enter_username': 'Enter your username',
        'enter_password': 'Enter your password',
        'remember_me': 'Remember me',
        'invalid_credentials': 'Invalid username or password',
        'login_with_otp': 'Login with OTP',
        'no_account': 'Don\'t have an account? Register',
        'or': 'or',
        
        // Welcome Message
        'welcome_message': 'Please login to access all features',
        
        // Profile Page
        'personal_info': 'Personal Information',
        'profile_picture': 'Profile Picture',
        'change_password': 'Change Password',
        'first_name': 'First Name',
        'last_name': 'Last Name',
        'email': 'Email',
        'phone': 'Phone Number',
        'avatar': 'Avatar',
        'current_password': 'Current Password',
        'new_password': 'New Password',
        'confirm_password': 'Confirm Password',
        'save_changes': 'Save Changes',
        'profile_error': 'Please correct the errors below',
        'enter_first_name': 'Enter your first name',
        'enter_last_name': 'Enter your last name',
        'enter_email': 'Enter your email',
        'enter_phone': 'Enter your phone number',
        'enter_current_password': 'Enter your current password',
        'enter_new_password': 'Enter new password',
        'confirm_new_password': 'Confirm new password',
        'search_placeholder': 'Search...',
        
        // Common UI Elements
        'loading': 'Loading...',
        'error_occurred': 'An error occurred',
        'try_again': 'Try again',
        'success': 'Success',
        'warning': 'Warning',
        'info': 'Information',
        'close': 'Close',
        'yes': 'Yes',
        'no': 'No',
        'select_option': 'Select...',
        'required_field': 'This field is required',
        'invalid_email': 'Invalid email address',
        'invalid_phone': 'Invalid phone number',
        'password_mismatch': 'Passwords do not match',
        'password_requirements': 'Password must be at least 8 characters long',
        'session_expired': 'Session expired, please login again',
        
        // Pagination
        'previous': 'Previous',
        'next': 'Next',
        'page': 'Page',
        'of': 'of',
        
        // Filters
        'filter': 'Filter',
        'clear_filters': 'Clear Filters',
        'sort_by': 'Sort by',
        'ascending': 'Ascending',
        'descending': 'Descending',
        
        // Time
        'today': 'Today',
        'yesterday': 'Yesterday',
        'tomorrow': 'Tomorrow',
        'days_ago': '{days} days ago',
        
        // Search
        'no_results': 'No results found',
        'search_results': 'Search Results',
        
        // Welcome Page
        'welcome_to_medicare': 'مرحباً بك في ميديكير',
        'welcome_to': 'مرحباً بك في',
        'medicare': 'ميديكير',
        'trusted_platform': 'منصتك الموثوقة لحجز المواعيد الطبية مع أفضل الأطباء والمستشفيات.',
        'find_hospitals': 'البحث عن المستشفيات',
        'why_choose_medicare': 'لماذا تختار ميديكير؟',
        'expert_doctors': 'أطباء خبراء',
        'connect_professionals': 'تواصل مع متخصصين طبيين مؤهلين وذوي خبرة.',
        'easy_booking': 'حجز سهل',
        'book_quickly': 'احجز المواعيد بسرعة وسهولة بنقرات قليلة.',
        'secure_private': 'آمن وخاص',
        'health_protected': 'معلوماتك الصحية محمية بأعلى معايير الأمان.',
        'switch_language': 'تغيير اللغة',
        'toggle_theme': 'تغيير المظهر',
        'home': 'الرئيسية',
        'menu': 'القائمة',
        'medical_booking_system': 'نظام حجز المواعيد الطبية',
    }
};

// Function to update all translations on the page
function updateTranslations(lang) {
    // Update elements with data-translate attribute
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    // Update elements with data-translate-placeholder attribute
    document.querySelectorAll('[data-translate-placeholder]').forEach(element => {
        const key = element.getAttribute('data-translate-placeholder');
        if (translations[lang] && translations[lang][key]) {
            element.placeholder = translations[lang][key];
        }
    });
}

// Export for use in other files
window.translations = translations;
window.updateTranslations = updateTranslations; 