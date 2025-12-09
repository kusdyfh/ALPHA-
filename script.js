// script.js - ملف JavaScript الرئيسي لـ ALPHA BOT

// تهيئة التطبيق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// وظيفة تهيئة التطبيق
function initializeApp() {
    // تهيئة نظام اللغة أولاً
    initializeLanguageSystem();
    
    // تهيئة شعار ALPHA BOT
    initializeLogo();
    
    // تهيئة زر الإيداع
    if (document.getElementById('depositBtn')) {
        initializeDepositButton();
    }
    
    // تهيئة الأرباح اللحظية المتحركة
    if (document.getElementById('profitsScroll')) {
        initializeLiveProfits();
    }
    
    // تهيئة العدّاد التنازلي في صفحة الداشبورد
    if (document.getElementById('countdown')) {
        initializeCountdown();
    }
    
    // تهيئة العد التنازلي للعرض الجديد
    if (document.getElementById('bonusCountdown')) {
        initializeBonusCountdown();
    }
    
    // تهيئة قسم خطط التداول المعدل
    if (document.getElementById('capitalAmount')) {
        initializeTradingPlans();
    }
    
    // تهيئة محرك البوت في صفحة البوت
    if (document.getElementById('startBot')) {
        initializeBotEngine();
    }
    
    // تهيئة تحديد الاستراتيجية
    if (document.querySelector('.strategies-grid')) {
        initializeStrategySelection();
    }
    
    // تهيئة تحديد مستوى المخاطرة
    if (document.querySelector('.risk-levels')) {
        initializeRiskSelection();
    }
    
    // تهيئة رادار السوق الحي
    if (document.getElementById('marketTrend')) {
        initializeMarketRadar();
    }
    
    // تهيئة صفحة الإيداع
    if (document.getElementById('depositAddress')) {
        initializeDepositPage();
    }
    
    // تحميل البيانات المحفوظة
    loadSavedData();
}

// نظام اللغة
let currentLang = 'ar';
let translations = {};

// تهيئة نظام اللغة
async function initializeLanguageSystem() {
    // تحميل اللغة المفضلة من localStorage
    const savedLang = localStorage.getItem('lang') || 'ar';
    await loadLanguage(savedLang);
    
    // إضافة مستمعات الأحداث لأزرار تبديل اللغة (فقط في الصفحة الرئيسية)
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const lang = this.getAttribute('data-lang');
                switchLanguage(lang);
            });
        });
    } else {
        // إخفاء أزرار اللغة في الصفحات الأخرى
        document.querySelectorAll('.language-switcher').forEach(switcher => {
            switcher.style.display = 'none';
        });
    }
    
    // تحديث واجهة أزرار اللغة
    updateLanguageButtons();
}

// تحميل ملف اللغة
async function loadLanguage(lang) {
    try {
        // إذا لم يكن هناك ملفات لغة، استخدم الترجمات المضمنة
        if (!translations[lang]) {
            translations[lang] = getBuiltInTranslations(lang);
        }
        
        currentLang = lang;
        localStorage.setItem('lang', lang);
        
        // تطبيق الترجمات
        applyTranslations();
        
        // تحديث اتجاه الصفحة
        updatePageDirection();
        
        // تحديث واجهة أزرار اللغة
        updateLanguageButtons();
    } catch (error) {
        console.error('Error loading language:', error);
    }
}

// الحصول على الترجمات المضمنة
function getBuiltInTranslations(lang) {
    const translations = {
        ar: {
            // شريط التنقل
            nav_home: "الرئيسية",
            nav_bot: "محرك البوت", 
            nav_history: "سجل التداول",
            
            // الصفحة الرئيسية
            wallet_balance: "رصيد المحفظة",
            withdraw: "سحب",
            deposit: "إيداع",
            live_profit: "الأرباح اللحظية",
            bot_signals: "توصيات البوت",
            trading_plans: "خطط التداول",
            days_15_offer: "عرض الإيداع الأول – بونص 15 يوم",
            best_offer: "الأفضل",
            first_deposit_bonus: "بونص 20% للإيداع فوق 500 USDT",
            select_plan: "اختيار الخطة",
            plan_3d: "3 أيام",
            plan_7d: "7 أيام",
            plan_30d: "30 يوم",
            plan_60d: "60 يوم",
            daily_profit: "الأرباح اليومية",
            cumulative_profit: "الأرباح التراكمية",
            total_profit: "الإجمالي",
            first_deposit_ended: "انتهى عرض الإيداع الأول.",
            special_offer: "عرض خاص محدود!",
            offer_description: "خصم 20% على جميع الخطط لمدة محدودة:",
            offer_ended: "انتهى العرض — سيتم إطلاق عرض جديد قريباً",
            plan_selected: "تم اختيار الخطة بنجاح!",
            
            // القسم الجديد
            enter_capital: "أدخل رأس المال ($)",
            min_100_usdt: "الحد الأدنى: 100 USDT",
            selected_plan: "الخطة المختارة",
            capital: "رأس المال:",
            plan_name: "الخطة:",
            daily_rate: "النسبة اليومية:",
            profit_type: "نوع الأرباح:",
            expected_profit: "الأرباح المتوقعة:",
            continue_to_bot: "المتابعة إلى محرك البوت",
            
            // صفحة البوت - عناصر جديدة
            plan_details: "تفاصيل خطتك",
            detail_capital: "رأس المال",
            detail_plan: "الخطة", 
            detail_profit_type: "نوع الأرباح",
            balance_check: "التحقق من الرصيد",
            required_capital: "الرصيد المطلوب لخطتك",
            current_balance: "رصيدك الحالي",
            balance_sufficient: "الرصيد كافٍ - يمكنك بدء التداول",
            balance_insufficient: "الرصيد غير كافٍ - تحتاج إلى إيداع",
            
            // العرض الجديد: بونص 20% لمدة 20 يوم
            '20day_offer': 'عرض 20 يوم – بونص 20%',
            '20day_bonus': 'بونص 20% للإيداعات من 500 إلى 1000 USDT',
            'bonus_expired': 'انتهى العرض – سيتم إطلاق عرض جديد قريباً',
            'bonus_countdown': 'الوقت المتبقي:',
            
            // صفحة الإيداع
            deposit_usdt: "إيداع USDT عبر شبكة TRON (TRC20)",
            deposit_description: "أرسل USDT فقط إلى العنوان التالي عبر شبكة TRC20",
            deposit_address: "عنوان الإيداع",
            copy_address: "نسخ العنوان",
            deposit_notes: "ملاحظات هامة:",
            min_deposit: "أقل مبلغ للإيداع: 100 USDT",
            deposit_time: "سيتم إضافة الرصيد خلال 3-5 دقائق",
            network_warning: "لا تقم بالإيداع من شبكة غير TRC20",
            usdt_only: "تأكد من إرسال USDT فقط",
            deposit_warning: "لن يتم قبول أي إيداع أقل من 100 USDT",
            confirm_deposit: "تم الإيداع",
            
            // صفحة البوت
            bot_engine: "محرك البوت الذكي",
            bot_description: "استخدم الذكاء الاصطناعي المتقدم لتحقيق أرباح مستمرة في الأسواق المالية",
            market_radar: "رادار السوق AI",
            market_trend: "مؤشر اتجاه السوق",
            confidence_rate: "نسبة الثقة",
            volume_movement: "حركة الفوليوم",
            active_coins: "العملات النشطة",
            strategy_options: "خيارات الاستراتيجية",
            grid_strategy: "تداول الشبكة - مناسب للأسواق الجانبية",
            dca_strategy: "متوسط التكلفة بالدولار - تقليل المخاطر",
            scalping_strategy: "تداول سريع - أرباح صغيرة متكررة",
            smart_ai_strategy: "الذكاء الاصطناعي - أفضل أداء",
            risk_level: "مستوى المخاطرة",
            low_risk: "منخفض",
            low_risk_desc: "مخاطرة منخفضة - أرباح متوسطة",
            medium_risk: "متوسط",
            medium_risk_desc: "توازن بين المخاطرة والعائد",
            high_risk: "عالي",
            high_risk_desc: "مخاطرة عالية - أرباح محتملة كبيرة",
            start_bot: "تشغيل البوت الآن 🚀",
            bot_stopped: "البوت متوقف حالياً",
            
            // صفحة السجل
            trade_history: "سجل التداول",
            no_trades: "لا توجد عمليات تداول حتى الآن.",
            
            // عام
            copied: "تم النسخ!",
            insufficient_balance: "رصيد غير كافٍ. يرجى الإيداع أولاً.",
            deposit_required: "الإيداع مطلوب لبدء التداول",
            min_capital_required: "الحد الأدنى لرأس المال هو 100 USDT"
        },
        en: {
            // شريط التنقل
            nav_home: "Home",
            nav_bot: "Bot Engine",
            nav_history: "Trade History",
            
            // الصفحة الرئيسية
            wallet_balance: "Wallet Balance",
            withdraw: "Withdraw",
            deposit: "Deposit",
            live_profit: "Live Profit",
            bot_signals: "Bot Signals",
            trading_plans: "Trading Plans",
            days_15_offer: "First Deposit Offer – 15 Days Bonus",
            best_offer: "Best",
            first_deposit_bonus: "20% Bonus for deposit above 500 USDT",
            select_plan: "Select Plan",
            plan_3d: "3 Days",
            plan_7d: "7 Days",
            plan_30d: "30 Days",
            plan_60d: "60 Days",
            daily_profit: "Daily Profit",
            cumulative_profit: "Cumulative Profit",
            total_profit: "Total",
            first_deposit_ended: "First deposit offer has ended.",
            special_offer: "Limited Special Offer!",
            offer_description: "20% discount on all plans for a limited time:",
            offer_ended: "Offer ended — new offer coming soon",
            plan_selected: "Plan selected successfully!",
            
            // القسم الجديد
            enter_capital: "Enter Capital ($)",
            min_100_usdt: "Minimum: 100 USDT",
            selected_plan: "Selected Plan",
            capital: "Capital:",
            plan_name: "Plan:",
            daily_rate: "Daily Rate:",
            profit_type: "Profit Type:",
            expected_profit: "Expected Profit:",
            continue_to_bot: "Continue to Bot Engine",
            
            // صفحة البوت - عناصر جديدة
            plan_details: "Plan Details",
            detail_capital: "Capital",
            detail_plan: "Plan",
            detail_profit_type: "Profit Type", 
            balance_check: "Balance Check",
            required_capital: "Required Capital for Your Plan",
            current_balance: "Your Current Balance",
            balance_sufficient: "Balance sufficient - You can start trading",
            balance_insufficient: "Insufficient balance - You need to deposit",
            
            // العرض الجديد: بونص 20% لمدة 20 يوم
            '20day_offer': '20-Day Offer – 20% Bonus',
            '20day_bonus': '20% Bonus for deposits from 500 to 1000 USDT',
            'bonus_expired': 'Offer expired – New offer coming soon',
            'bonus_countdown': 'Time remaining:',
            
            // صفحة الإيداع
            deposit_usdt: "Deposit USDT via TRON Network (TRC20)",
            deposit_description: "Send only USDT to the following address via TRC20 network",
            deposit_address: "Deposit Address",
            copy_address: "Copy Address",
            deposit_notes: "Important Notes:",
            min_deposit: "Minimum deposit: 100 USDT",
            deposit_time: "Balance will be added within 3-5 minutes",
            network_warning: "Do not deposit from a network other than TRC20",
            usdt_only: "Make sure to send only USDT",
            deposit_warning: "No deposit under 100 USDT will be accepted",
            confirm_deposit: "I have deposited",
            
            // صفحة البوت
            bot_engine: "Smart Bot Engine",
            bot_description: "Use advanced AI to achieve consistent profits in financial markets",
            market_radar: "AI Market Radar",
            market_trend: "Market Trend",
            confidence_rate: "Confidence Rate",
            volume_movement: "Volume Movement",
            active_coins: "Active Coins",
            strategy_options: "Strategy Options",
            grid_strategy: "Grid Trading - Suitable for sideways markets",
            dca_strategy: "Dollar Cost Averaging - Risk reduction",
            scalping_strategy: "Fast Trading - Frequent small profits",
            smart_ai_strategy: "Artificial Intelligence - Best performance",
            risk_level: "Risk Level",
            low_risk: "Low",
            low_risk_desc: "Low risk - Medium profits",
            medium_risk: "Medium",
            medium_risk_desc: "Balance between risk and return",
            high_risk: "High",
            high_risk_desc: "High risk - Potential large profits",
            start_bot: "Start Bot Now 🚀",
            bot_stopped: "Bot is currently stopped",
            
            // صفحة السجل
            trade_history: "Trade History",
            no_trades: "No trades yet.",
            
            // عام
            copied: "Copied!",
            insufficient_balance: "Insufficient balance. Please deposit first.",
            deposit_required: "Deposit required to start trading",
            min_capital_required: "Minimum capital required is 100 USDT"
        }
    };
    
    return translations[lang] || translations['ar'];
}

// تطبيق الترجمات
function applyTranslations() {
    document.querySelectorAll('[data-lang-key]').forEach(element => {
        const key = element.getAttribute('data-lang-key');
        if (translations[currentLang] && translations[currentLang][key]) {
            element.textContent = translations[currentLang][key];
        }
    });
}

// تبديل اللغة
async function switchLanguage(lang) {
    if (lang !== currentLang) {
        await loadLanguage(lang);
        
        // إعادة حساب الأرباح عند تغيير اللغة
        if (document.getElementById('capitalAmount')) {
            updateAllProfitCalculations();
            updatePlanSummary();
        }
    }
}

// تحديث اتجاه الصفحة
function updatePageDirection() {
    document.body.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', currentLang);
}

// تحديث واجهة أزرار اللغة
function updateLanguageButtons() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        const lang = btn.getAttribute('data-lang');
        if (lang === currentLang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// تهيئة شعار ALPHA BOT
function initializeLogo() {
    console.log('شعار ALPHA BOT جاهز');
}

// تهيئة زر الإيداع
function initializeDepositButton() {
    const depositBtn = document.getElementById('depositBtn');
    
    depositBtn.addEventListener('click', function() {
        // الحصول على رأس المال المدخل إذا كان موجودًا
        const capitalInput = document.getElementById('capitalAmount');
        let depositAmount = 1000; // القيمة الافتراضية
        
        if (capitalInput && capitalInput.value) {
            depositAmount = parseFloat(capitalInput.value);
        }
        
        // حفظ مبلغ الإيداع للاستخدام في صفحة الإيداع
        localStorage.setItem('suggestedDepositAmount', depositAmount);
        window.location.href = "deposit.html";
    });
}

// تهيئة الأرباح اللحظية المتحركة
function initializeLiveProfits() {
    const profitsScroll = document.getElementById('profitsScroll');
    const totalProfitElement = document.getElementById('totalProfit');
    
    // بيانات الأرباح العشوائية
    const liveProfits = [
        "+$12.32", "+$8.44", "+$15.90", "+$6.12",
        "+$9.77", "+$13.05", "+$7.88", "+$11.22"
    ];
    
    let totalProfit = 0;
    let profitItems = [];
    
    // تهيئة القائمة الأولية
    function initializeProfitList() {
        profitsScroll.innerHTML = '';
        profitItems = [];
        
        // إضافة 4 عناصر أولية
        for (let i = 0; i < 4; i++) {
            addProfitItem();
        }
    }
    
    // إضافة عنصر ربح جديد
    function addProfitItem() {
        const randomProfit = liveProfits[Math.floor(Math.random() * liveProfits.length)];
        const profitValue = parseFloat(randomProfit.replace('+$', ''));
        
        // تحديث إجمالي الأرباح
        totalProfit += profitValue;
        totalProfitElement.textContent = `+$${totalProfit.toFixed(2)}`;
        
        // إنشاء عنصر الربح الجديد
        const profitItem = document.createElement('div');
        profitItem.className = 'profit-item';
        profitItem.textContent = randomProfit;
        
        // إضافة العنصر للقائمة
        profitsScroll.appendChild(profitItem);
        profitItems.push(profitItem);
        
        // إضافة تأثير ظهور
        profitItem.style.animation = 'fadeInUp 0.5s ease';
        
        // إذا تجاوزت القائمة 5 عناصر، احذف الأقدم
        if (profitItems.length > 5) {
            const oldestItem = profitItems.shift();
            oldestItem.style.animation = 'fadeInUp 0.5s ease reverse';
            setTimeout(() => {
                if (oldestItem.parentNode) {
                    oldestItem.parentNode.removeChild(oldestItem);
                }
            }, 500);
        }
    }
    
    // بدء التحديث التلقائي
    initializeProfitList();
    setInterval(addProfitItem, 4000); // تحديث كل 4 ثوانٍ
}

// تهيئة العدّاد التنازلي لمدة 15 يوم
function initializeCountdown() {
    const countdownElement = document.getElementById('countdown');
    const offerExpiredElement = document.getElementById('offerExpired');
    const firstDepositPlan = document.getElementById('firstDepositPlan');
    const offerExpiredMessage = document.getElementById('offerExpiredMessage');
    
    // تحقق مما إذا كان هناك وقت بداية محفوظ
    let startTime = localStorage.getItem('countdownStartTime');
    
    // إذا لم يكن هناك وقت بداية، قم بتعيينه الآن
    if (!startTime) {
        startTime = new Date().getTime();
        localStorage.setItem('countdownStartTime', startTime);
    } else {
        startTime = parseInt(startTime);
    }
    
    // مدة العدّاد: 15 يوم (بالمللي ثانية)
    const countdownDuration = 15 * 24 * 60 * 60 * 1000;
    const endTime = startTime + countdownDuration;
    
    function updateCountdown() {
        const now = new Date().getTime();
        const timeLeft = endTime - now;
        
        if (timeLeft <= 0) {
            // انتهى العدّاد
            countdownElement.style.display = 'none';
            offerExpiredElement.style.display = 'block';
            
            // إخفاء خطة الإيداع الأول
            if (firstDepositPlan) {
                firstDepositPlan.style.display = 'none';
            }
            if (offerExpiredMessage) {
                offerExpiredMessage.style.display = 'block';
            }
            
            clearInterval(countdownInterval);
            return;
        }
        
        // حساب الأيام، الساعات، الدقائق، الثواني المتبقية
        const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
        
        // عرض العدّاد بصيغة DD:HH:MM:SS
        countdownElement.textContent = 
            `${days.toString().padStart(2, '0')}:${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    
    // تحديث العدّاد كل ثانية
    const countdownInterval = setInterval(updateCountdown, 1000);
    updateCountdown(); // التشغيل الأولي
}

// تهيئة العد التنازلي للعرض الجديد (20 يوم)
function initializeBonusCountdown() {
    const bonusCountdownElement = document.getElementById('bonusCountdown');
    const bonusPlan = document.getElementById('20dayBonusPlan');
    
    // تحقق مما إذا كان هناك وقت بداية محفوظ للعرض الجديد
    let bonusStartTime = localStorage.getItem('bonusCountdownStartTime');
    
    // إذا لم يكن هناك وقت بداية، قم بتعيينه الآن
    if (!bonusStartTime) {
        bonusStartTime = new Date().getTime();
        localStorage.setItem('bonusCountdownStartTime', bonusStartTime);
    } else {
        bonusStartTime = parseInt(bonusStartTime);
    }
    
    // مدة العد التنازلي: 20 يوم (بالمللي ثانية)
    const bonusDuration = 20 * 24 * 60 * 60 * 1000;
    const bonusEndTime = bonusStartTime + bonusDuration;
    
    function updateBonusCountdown() {
        const now = new Date().getTime();
        const timeLeft = bonusEndTime - now;
        
        if (timeLeft <= 0) {
            // انتهى العرض
            bonusCountdownElement.textContent = translations[currentLang]['bonus_expired'] || 'انتهى العرض';
            bonusCountdownElement.style.color = 'var(--text-gray)';
            
            // تعطيل زر الاختيار
            if (bonusPlan) {
                const selectBtn = bonusPlan.querySelector('.select-plan');
                if (selectBtn) {
                    selectBtn.disabled = true;
                    selectBtn.style.opacity = '0.6';
                    selectBtn.style.cursor = 'not-allowed';
                }
            }
            
            clearInterval(bonusCountdownInterval);
            return;
        }
        
        // حساب الأيام، الساعات، الدقائق، الثواني المتبقية
        const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
        
        // عرض العد التنازلي بصيغة DD:HH:MM:SS
        bonusCountdownElement.textContent = 
            `${days.toString().padStart(2, '0')}:${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        // تغيير اللون عند اقتراب النهاية (أقل من يومين)
        if (days < 2) {
            bonusCountdownElement.style.color = '#FF4D4F';
        }
    }
    
    // تحديث العد التنازلي كل ثانية
    const bonusCountdownInterval = setInterval(updateBonusCountdown, 1000);
    updateBonusCountdown(); // التشغيل الأولي
}

// تهيئة قسم خطط التداول المعدل
function initializeTradingPlans() {
    const capitalInput = document.getElementById('capitalAmount');
    const profitTypeRadios = document.querySelectorAll('input[name="profitType"]');
    const planItems = document.querySelectorAll('.plan-item');
    const selectPlanButtons = document.querySelectorAll('.select-plan');
    const continueButton = document.getElementById('continueToBot');
    const planSummary = document.getElementById('planSummary');
    
    // خطة التداول المختارة
    let selectedPlan = null;
    
    // تحميل البيانات المحفوظة
    const savedCapital = localStorage.getItem('selectedCapital');
    const savedPlan = localStorage.getItem('selectedPlan');
    const savedProfitType = localStorage.getItem('profitType') || 'daily';
    
    if (savedCapital) {
        capitalInput.value = savedCapital;
    }
    
    // تعيين نوع حساب الأرباح
    if (savedProfitType) {
        document.querySelector(`input[name="profitType"][value="${savedProfitType}"]`).checked = true;
    }
    
    // تحديث جميع حسابات الأرباح
    function updateAllProfitCalculations() {
        const capital = parseFloat(capitalInput.value) || 0;
        const profitType = document.querySelector('input[name="profitType"]:checked').value;
        
        // تحديث حسابات كل خطة
        planItems.forEach(planItem => {
            const planId = planItem.getAttribute('data-plan');
            updatePlanProfit(planItem, planId, capital, profitType);
        });
    }
    
    // تحديث حساب أرباح خطة محددة
    function updatePlanProfit(planItem, planId, capital, profitType) {
        if (capital < 100) {
            // إذا كان رأس المال أقل من الحد الأدنى
            const dailyProfitElement = planItem.querySelector('.profit-amount');
            const totalProfitElement = planItem.querySelector('.total-profit-amount');
            
            if (dailyProfitElement) dailyProfitElement.textContent = '+$0.00';
            if (totalProfitElement) totalProfitElement.textContent = '+$0.00';
            return;
        }
        
        let dailyRate = 0;
        let days = 0;
        let bonusRate = 0;
        
        // تحديد النسبة اليومية وعدد الأيام حسب الخطة
        switch(planId) {
            case 'first-deposit':
                dailyRate = 20; // بونص 20%
                days = 15;
                bonusRate = 20;
                break;
            case '20d-bonus':
                dailyRate = 20; // بونص 20%
                days = 20;
                bonusRate = 20;
                break;
            case '3d':
                dailyRate = 1; // 1%
                days = 3;
                break;
            case '7d':
                dailyRate = 1.5; // 1.5%
                days = 7;
                break;
            case '30d':
                dailyRate = 2; // 2%
                days = 30;
                break;
            case '60d':
                dailyRate = 3; // 3%
                days = 60;
                break;
        }
        
        // حساب الأرباح اليومية
        let dailyProfit = (capital * dailyRate) / 100;
        
        // حساب الأرباح الإجمالية
        let totalProfit;
        if (profitType === 'cumulative') {
            // حساب الأرباح التراكمية (الفائدة المركبة)
            let tempCapital = capital;
            for (let i = 0; i < days; i++) {
                tempCapital += (tempCapital * dailyRate) / 100;
            }
            totalProfit = tempCapital - capital;
        } else {
            // حساب الأرباح اليومية العادية (الفائدة البسيطة)
            totalProfit = dailyProfit * days;
        }
        
        // إضافة البونص للعروض الخاصة
        if (bonusRate > 0) {
            const bonus = (capital * bonusRate) / 100;
            totalProfit += bonus;
        }
        
        // تحديث العناصر في الواجهة
        const dailyProfitElement = planItem.querySelector('.profit-amount');
        const totalProfitElement = planItem.querySelector('.total-profit-amount');
        
        if (dailyProfitElement) {
            dailyProfitElement.textContent = `+$${dailyProfit.toFixed(2)}`;
        }
        
        if (totalProfitElement) {
            totalProfitElement.textContent = `+$${totalProfit.toFixed(2)}`;
        }
    }
    
    // تحديث ملخص الخطة المختارة
    function updatePlanSummary() {
        if (!selectedPlan) {
            planSummary.style.display = 'none';
            return;
        }
        
        const capital = parseFloat(capitalInput.value) || 0;
        const profitType = document.querySelector('input[name="profitType"]:checked').value;
        const planId = selectedPlan.getAttribute('data-plan');
        
        let planName = '';
        let dailyRate = 0;
        let days = 0;
        let bonusRate = 0;
        
        // تحديد اسم الخطة والنسبة
        switch(planId) {
            case 'first-deposit':
                planName = translations[currentLang]['days_15_offer'];
                dailyRate = 20;
                days = 15;
                bonusRate = 20;
                break;
            case '20d-bonus':
                planName = translations[currentLang]['20day_offer'];
                dailyRate = 20;
                days = 20;
                bonusRate = 20;
                break;
            case '3d':
                planName = translations[currentLang]['plan_3d'];
                dailyRate = 1;
                days = 3;
                break;
            case '7d':
                planName = translations[currentLang]['plan_7d'];
                dailyRate = 1.5;
                days = 7;
                break;
            case '30d':
                planName = translations[currentLang]['plan_30d'];
                dailyRate = 2;
                days = 30;
                break;
            case '60d':
                planName = translations[currentLang]['plan_60d'];
                dailyRate = 3;
                days = 60;
                break;
        }
        
        // حساب الأرباح
        let totalProfit;
        if (profitType === 'cumulative') {
            // حساب الأرباح التراكمية
            let tempCapital = capital;
            for (let i = 0; i < days; i++) {
                tempCapital += (tempCapital * dailyRate) / 100;
            }
            totalProfit = tempCapital - capital;
        } else {
            // حساب الأرباح اليومية العادية
            totalProfit = ((capital * dailyRate) / 100) * days;
        }
        
        // إضافة البونص للعروض الخاصة
        if (bonusRate > 0) {
            const bonus = (capital * bonusRate) / 100;
            totalProfit += bonus;
        }
        
        // تحديث عناصر الملخص
        document.getElementById('summaryCapital').textContent = `$${capital.toFixed(2)}`;
        document.getElementById('summaryPlan').textContent = planName;
        document.getElementById('summaryDailyRate').textContent = `${dailyRate}% يومياً`;
        document.getElementById('summaryProfitType').textContent = profitType === 'cumulative' ? 
            translations[currentLang]['cumulative_profit'] : 
            translations[currentLang]['daily_profit'];
        document.getElementById('summaryTotalProfit').textContent = `+$${totalProfit.toFixed(2)}`;
        
        // عرض قسم الملخص
        planSummary.style.display = 'block';
    }
    
    // مستمع حدث لإدخال رأس المال
    capitalInput.addEventListener('input', function() {
        const value = parseFloat(this.value) || 0;
        
        // التحقق من الحد الأدنى
        if (value < 100) {
            this.style.borderColor = '#FF4D4F';
            document.getElementById('capitalInfo').style.color = '#FF4D4F';
        } else {
            this.style.borderColor = 'var(--green-primary)';
            document.getElementById('capitalInfo').style.color = 'var(--text-secondary)';
        }
        
        // حفظ رأس المال
        localStorage.setItem('selectedCapital', value);
        
        // تحديث جميع الحسابات
        updateAllProfitCalculations();
        
        // تحديث الملخص إذا كانت هناك خطة مختارة
        if (selectedPlan) {
            updatePlanSummary();
        }
    });
    
    // مستمعات الأحداث لأنواع حساب الأرباح
    profitTypeRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            const profitType = this.value;
            localStorage.setItem('profitType', profitType);
            
            // تحديث جميع الحسابات
            updateAllProfitCalculations();
            
            // تحديث الملخص إذا كانت هناك خطة مختارة
            if (selectedPlan) {
                updatePlanSummary();
            }
        });
    });
    
    // مستمعات الأحداث لاختيار الخطط
    planItems.forEach(planItem => {
        planItem.addEventListener('click', function(e) {
            // منع التنشيط عند النقر على زر الاختيار
            if (e.target.classList.contains('btn-outline')) return;
            
            const capital = parseFloat(capitalInput.value) || 0;
            
            // التحقق من الحد الأدنى لرأس المال
            if (capital < 100) {
                alert(translations[currentLang]['min_capital_required']);
                return;
            }
            
            const planId = this.getAttribute('data-plan');
            const countdownElement = document.getElementById('bonusCountdown');
            
            // التحقق من انتهاء العرض (للخطة الجديدة فقط)
            if (planId === '20d-bonus' && countdownElement && countdownElement.textContent.includes('انتهى')) {
                alert('هذا العرض انتهى صلاحيته');
                return;
            }
            
            // إزالة النشط من جميع الخطط
            planItems.forEach(plan => plan.classList.remove('active-plan'));
            
            // إضافة النشط للخطة المحددة
            this.classList.add('active-plan');
            selectedPlan = this;
            
            // حفظ الخطة المختارة
            localStorage.setItem('selectedPlan', planId);
            
            // تحديث الملخص
            updatePlanSummary();
        });
    });
    
    // مستمعات الأحداث لأزرار اختيار الخطة
    selectPlanButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            
            const planItem = this.closest('.plan-item');
            const capital = parseFloat(capitalInput.value) || 0;
            
            // التحقق من الحد الأدنى لرأس المال
            if (capital < 100) {
                alert(translations[currentLang]['min_capital_required']);
                return;
            }
            
            const planId = planItem.getAttribute('data-plan');
            const countdownElement = document.getElementById('bonusCountdown');
            
            // التحقق من انتهاء العرض (للخطة الجديدة فقط)
            if (planId === '20d-bonus' && countdownElement && countdownElement.textContent.includes('انتهى')) {
                alert('هذا العرض انتهى صلاحيته');
                return;
            }
            
            // إزالة النشط من جميع الخطط
            planItems.forEach(plan => plan.classList.remove('active-plan'));
            
            // إضافة النشط للخطة المحددة
            planItem.classList.add('active-plan');
            selectedPlan = planItem;
            
            // حفظ الخطة المختارة
            localStorage.setItem('selectedPlan', planId);
            
            // تحديث الملخص
            updatePlanSummary();
            
            // عرض رسالة تأكيد
            alert(translations[currentLang]['plan_selected']);
        });
    });
    
    // مستمع حدث للمتابعة إلى محرك البوت
    if (continueButton) {
        continueButton.addEventListener('click', function() {
            if (!selectedPlan) {
                alert('يرجى اختيار خطة تداول أولاً');
                return;
            }
            
            const capital = parseFloat(capitalInput.value) || 0;
            
            // التحقق من الحد الأدنى لرأس المال
            if (capital < 100) {
                alert(translations[currentLang]['min_capital_required']);
                return;
            }
            
            // حفظ جميع البيانات للاستخدام في الصفحات الأخرى
            const userData = {
                capital: capital,
                plan: selectedPlan.getAttribute('data-plan'),
                planName: selectedPlan.querySelector('h3').textContent,
                profitType: document.querySelector('input[name="profitType"]:checked').value,
                timestamp: new Date().getTime()
            };
            
            localStorage.setItem('userTradingData', JSON.stringify(userData));
            
            // الانتقال إلى صفحة محرك البوت
            window.location.href = "bot.html";
        });
    }
    
    // تحديث الحسابات الأولية
    updateAllProfitCalculations();
    
    // إذا كانت هناك خطة محفوظة مسبقًا، تحديدها
    if (savedPlan) {
        const savedPlanItem = document.querySelector(`[data-plan="${savedPlan}"]`);
        if (savedPlanItem) {
            savedPlanItem.classList.add('active-plan');
            selectedPlan = savedPlanItem;
            updatePlanSummary();
        }
    }
}

// تهيئة محرك البوت مع التحقق من رأس المال
function initializeBotEngine() {
    const startButton = document.getElementById('startBot');
    const botStatus = document.getElementById('botStatus');
    const balanceCheck = document.getElementById('balanceCheck');
    const requiredCapitalElement = document.getElementById('requiredCapital');
    const currentBalanceElement = document.getElementById('currentBalanceBot');
    const checkStatusElement = document.getElementById('checkStatus');
    const tradingDetails = document.getElementById('tradingDetails');
    
    // تحميل بيانات المستخدم المحفوظة
    let userData = JSON.parse(localStorage.getItem('userTradingData')) || null;
    const userBalance = parseFloat(localStorage.getItem('userBalance')) || 0;
    
    // عرض تفاصيل التداول إذا كان هناك بيانات
    if (userData && userData.capital) {
        displayTradingDetails(userData);
        
        // عرض قسم التحقق من الرصيد
        if (balanceCheck) balanceCheck.style.display = 'block';
        
        const requiredCapital = userData.capital || 0;
        
        // تحديث العناصر مع التنسيق الصحيح
        if (requiredCapitalElement) {
            requiredCapitalElement.textContent = `$${requiredCapital.toFixed(2)}`;
        }
        
        if (currentBalanceElement) {
            currentBalanceElement.textContent = `$${userBalance.toFixed(2)}`;
        }
        
        // تحديد حالة الرصيد
        if (userBalance >= requiredCapital) {
            if (checkStatusElement) {
                checkStatusElement.innerHTML = '✅ ' + (translations[currentLang]?.['balance_sufficient'] || 'الرصيد كافٍ - يمكنك بدء التداول');
                checkStatusElement.className = 'check-status status-sufficient';
            }
            if (startButton) startButton.disabled = false;
        } else {
            const needed = requiredCapital - userBalance;
            if (checkStatusElement) {
                checkStatusElement.innerHTML = `❌ ${translations[currentLang]?.['balance_insufficient'] || 'الرصيد غير كافٍ - تحتاج إلى إيداع'} $${needed.toFixed(2)} USDT`;
                checkStatusElement.className = 'check-status status-insufficient';
            }
            if (startButton) startButton.disabled = false;
        }
    } else {
        // لا توجد بيانات تداول
        if (balanceCheck) balanceCheck.style.display = 'none';
        if (tradingDetails) tradingDetails.style.display = 'none';
    }
    
    // تحديث حالة البوت
    function updateBotStatus() {
        if (userData && userData.planName) {
            botStatus.textContent = `${translations[currentLang]['selected_plan']}: ${userData.planName}`;
            botStatus.style.color = 'var(--green-primary)';
        } else {
            botStatus.textContent = translations[currentLang]['bot_stopped'];
            botStatus.style.color = 'var(--text-gray)';
        }
    }
    
    updateBotStatus();
    
    // إضافة مستمع حدث للزر
    startButton.addEventListener('click', function() {
        if (!userData) {
            // إذا لم يكن هناك بيانات تداول، توجيه إلى صفحة الخطط
            alert(translations[currentLang]['deposit_required']);
            window.location.href = "index.html#plans";
            return;
        }
        
        const requiredCapital = userData.capital || 0;
        
        if (userBalance < requiredCapital) {
            // إذا كان الرصيد غير كافٍ، توجيه إلى صفحة الإيداع
            const neededAmount = requiredCapital - userBalance;
            const depositMessage = translations[currentLang]['insufficient_balance'] + 
                                  `\nالمبلغ الناقص: $${neededAmount.toFixed(2)} USDT` +
                                  `\nالمبلغ الكامل المطلوب: $${requiredCapital.toFixed(2)} USDT`;
            alert(depositMessage);
            
            // حفظ مبلغ الإيداع المطلوب
            localStorage.setItem('suggestedDepositAmount', requiredCapital);
            localStorage.setItem('depositRedirect', 'true');
            
            // الانتقال إلى صفحة الإيداع مباشرة
            window.location.href = "deposit.html";
            return;
        }
        
        // إذا كان كل شيء جاهزًا، بدء تشغيل البوت
        startButton.textContent = 'جارِ التشغيل...';
        startButton.disabled = true;
        
        // محاكاة بدء تشغيل البوت
        setTimeout(() => {
            alert('✅ تم تشغيل البوت بنجاح! يبدأ البوت الآن في التداول الآلي.');
            startButton.textContent = translations[currentLang]['start_bot'];
            startButton.disabled = false;
            botStatus.textContent = 'البوت يعمل الآن بنشاط';
            botStatus.style.color = 'var(--green-primary)';
            
            // حفظ حالة تشغيل البوت
            localStorage.setItem('botRunning', 'true');
            localStorage.setItem('botStartTime', new Date().getTime());
            
            // تحديث حالة التحقق من الرصيد
            if (checkStatusElement) {
                checkStatusElement.innerHTML = '✅ البوت يعمل الآن - جارِ تحقيق الأرباح';
                checkStatusElement.className = 'check-status status-sufficient';
            }
        }, 1500);
    });
}

// عرض تفاصيل التداول في صفحة البوت
function displayTradingDetails(userData) {
    const detailsElement = document.getElementById('tradingDetails');
    if (!detailsElement) return;
    
    detailsElement.style.display = 'block';
    
    // تحديث القيم
    const capitalElement = document.getElementById('detailCapital');
    const planElement = document.getElementById('detailPlan');
    const profitTypeElement = document.getElementById('detailProfitType');
    
    if (capitalElement) capitalElement.textContent = `$${userData.capital?.toFixed(2) || '0'}`;
    if (planElement) planElement.textContent = userData.planName || 'غير محدد';
    if (profitTypeElement) {
        profitTypeElement.textContent = 
            userData.profitType === 'cumulative' ? 
            (translations[currentLang]?.['cumulative_profit'] || 'تراكمية') : 
            (translations[currentLang]?.['daily_profit'] || 'يومية');
    }
}

// تهيئة تحديد الاستراتيجية
function initializeStrategySelection() {
    const strategyItems = document.querySelectorAll('.strategy-item');
    
    // تحميل الاستراتيجية المختارة من localStorage
    const selectedStrategy = localStorage.getItem('selectedStrategy') || 'smart-ai';
    
    // تعيين الخيار المناسب كنشط
    strategyItems.forEach(item => {
        if (item.getAttribute('data-strategy') === selectedStrategy) {
            item.classList.add('active-strategy');
        }
    });
    
    // إضافة مستمعات الأحداث للاستراتيجيات
    strategyItems.forEach(item => {
        item.addEventListener('click', function() {
            // إزالة النشط من جميع الاستراتيجيات
            strategyItems.forEach(strategy => strategy.classList.remove('active-strategy'));
            
            // إضافة النشط للاستراتيجية المحددة
            this.classList.add('active-strategy');
            
            // حفظ الاستراتيجية المختارة في localStorage
            const strategyId = this.getAttribute('data-strategy');
            localStorage.setItem('selectedStrategy', strategyId);
        });
    });
}

// تهيئة تحديد مستوى المخاطرة
function initializeRiskSelection() {
    const riskItems = document.querySelectorAll('.risk-item');
    
    // تحميل مستوى المخاطرة المختار من localStorage
    const selectedRisk = localStorage.getItem('riskLevel') || 'medium';
    
    // تعيين الخيار المناسب كنشط
    riskItems.forEach(item => {
        if (item.getAttribute('data-risk') === selectedRisk) {
            item.classList.add('active-risk');
        }
    });
    
    // إضافة مستمعات الأحداث لمستويات المخاطرة
    riskItems.forEach(item => {
        item.addEventListener('click', function() {
            // إزالة النشط من جميع العناصر
            riskItems.forEach(i => i.classList.remove('active-risk'));
            
            // إضافة النشط للعنصر المحدد
            this.classList.add('active-risk');
            
            // حفظ مستوى المخاطرة المختار
            const riskLevel = this.getAttribute('data-risk');
            localStorage.setItem('riskLevel', riskLevel);
        });
    });
}

// تهيئة رادار السوق الحي
function initializeMarketRadar() {
    const marketTrend = document.getElementById('marketTrend');
    const confidenceRate = document.getElementById('confidenceRate');
    const volumeMovement = document.getElementById('volumeMovement');
    const activeCoins = document.getElementById('activeCoins');
    
    function updateMarketRadar() {
        // تحديث مؤشر اتجاه السوق (بين +1% و +8%) - إيجابي دائماً
        const trendValue = (Math.random() * 7 + 1).toFixed(1);
        marketTrend.textContent = `+${trendValue}%`;
        marketTrend.className = `stat-value positive`;
        
        // تحديث نسبة الثقة (بين 88% و 98%) - عالية دائماً
        const confidenceValue = Math.floor(Math.random() * 10 + 88);
        confidenceRate.textContent = `${confidenceValue}%`;
        
        // تحديث حركة الفوليوم (بين +5% و +20%) - إيجابي دائماً
        const volumeValue = (Math.random() * 15 + 5).toFixed(1);
        volumeMovement.textContent = `+${volumeValue}%`;
        volumeMovement.className = `stat-value positive`;
        
        // تحديث العملات النشطة (بين 25 و 40) - نشطة دائماً
        const coinsValue = Math.floor(Math.random() * 15 + 25);
        activeCoins.textContent = coinsValue;
    }
    
    // تحديث رادار السوق كل 5 دقائق (300000 مللي ثانية)
    updateMarketRadar();
    setInterval(updateMarketRadar, 300000);
}

// تهيئة صفحة الإيداع
function initializeDepositPage() {
    const depositAddress = document.getElementById('depositAddress');
    const copyButton = document.getElementById('copyAddress');
    const confirmButton = document.getElementById('confirmDeposit');
    
    // التحقق مما إذا كان هناك مبلغ إيداع موصى به
    const suggestedDeposit = localStorage.getItem('suggestedDepositAmount');
    const depositRedirect = localStorage.getItem('depositRedirect');
    const userData = JSON.parse(localStorage.getItem('userTradingData')) || {};
    
    // إذا كان هناك إعادة توجيه من صفحة البوت، عرض المبلغ المطلوب
    if (suggestedDeposit && depositRedirect === 'true') {
        // عرض رسالة تذكيرية
        setTimeout(() => {
            const depositMessage = `مبلغ الإيداع الموصى به: $${suggestedDeposit} USDT\n\nهذا هو المبلغ المطلوب للخطة المختارة.`;
            alert(depositMessage);
        }, 500);
        
        // إضافة ملاحظة بجوار زر الإيداع
        const depositConfirmDiv = document.querySelector('.deposit-confirm');
        if (depositConfirmDiv) {
            const noteDiv = document.createElement('div');
            noteDiv.className = 'deposit-note';
            noteDiv.style.marginTop = '15px';
            noteDiv.style.padding = '12px';
            noteDiv.style.backgroundColor = 'rgba(0, 196, 140, 0.1)';
            noteDiv.style.borderRadius = '8px';
            noteDiv.style.color = 'var(--green-primary)';
            noteDiv.style.fontSize = '15px';
            noteDiv.style.textAlign = 'center';
            noteDiv.innerHTML = `✓ مطلوب لبدء التداول: <strong>$${suggestedDeposit} USDT</strong>`;
            depositConfirmDiv.insertBefore(noteDiv, confirmButton);
        }
    }
    
    // نسخ عنوان الإيداع
    copyButton.addEventListener('click', function() {
        const address = depositAddress.textContent;
        navigator.clipboard.writeText(address).then(() => {
            // تغيير نص الزر مؤقتاً للإشارة إلى النسخ
            const originalText = copyButton.textContent;
            copyButton.textContent = translations[currentLang]['copied'] || 'تم النسخ!';
            
            setTimeout(() => {
                copyButton.textContent = originalText;
            }, 2000);
        }).catch(() => {
            // طريقة بديلة للنسخ
            const textArea = document.createElement('textarea');
            textArea.value = address;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            
            copyButton.textContent = translations[currentLang]['copied'] || 'تم النسخ!';
            setTimeout(() => {
                copyButton.textContent = originalText;
            }, 2000);
        });
    });
    
    // تأكيد الإيداع
    confirmButton.addEventListener('click', function() {
        // محاكاة عملية الإيداع
        confirmButton.textContent = 'جارِ المعالجة...';
        confirmButton.disabled = true;
        
        setTimeout(() => {
            // تحديد مبلغ الإيداع
            const depositAmount = suggestedDeposit || 1000;
            
            // تحديث رصيد المحفظة في localStorage
            const currentBalance = parseFloat(localStorage.getItem('userBalance')) || 0;
            const newBalance = currentBalance + parseFloat(depositAmount);
            localStorage.setItem('userBalance', newBalance);
            
            // تحديث بيانات المستخدم
            userData.deposited = true;
            userData.balance = newBalance;
            localStorage.setItem('userTradingData', JSON.stringify(userData));
            
            // إزالة إشارة التوجيه
            localStorage.removeItem('depositRedirect');
            
            // عرض رسالة نجاح
            alert(`✅ تم إيداع $${depositAmount} USDT بنجاح!\n\nرصيدك الحالي: $${newBalance.toFixed(2)} USDT\nسيتم توجيهك إلى صفحة البوت.`);
            
            // الانتقال إلى صفحة البوت بعد تأكيد الإيداع
            window.location.href = "bot.html";
        }, 2000);
    });
}

// تحميل البيانات المحفوظة وتحديث واجهة المستخدم
function loadSavedData() {
    // تجاهل أي رصيد مخزن مسبقًا وضبط المحفظة على 0
    localStorage.setItem('userBalance', 0);
    
    const userBalance = 0; // دائمًا نبدأ من 0
    const balanceElement = document.getElementById('currentBalance');
    
    if (balanceElement) {
        balanceElement.textContent = `$${userBalance.toFixed(2)}`;
        
        // عرض نسبة التغير 0.0% فقط
        const balanceChangeElement = document.getElementById('balanceChange');
        if (balanceChangeElement) {
            balanceChangeElement.textContent = '+0.0%';
            balanceChangeElement.className = 'balance-change positive';
        }
    }
    
    // تحديث رصيد صفحة البوت إذا كان موجوداً
    const currentBalanceBotElement = document.getElementById('currentBalanceBot');
    if (currentBalanceBotElement) {
        currentBalanceBotElement.textContent = `$${userBalance.toFixed(2)}`;
    }
    
    // عرض رسالة ترحيب إذا كان البوت يعمل
    const botRunning = localStorage.getItem('botRunning');
    if (botRunning === 'true') {
        setTimeout(() => {
            console.log('البوت يعمل حاليًا...');
        }, 1000);
    }
}

// إضافة تأثيرات تفاعلية للأزرار
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.98)';
        });
        
        button.addEventListener('mouseup', function() {
            this.style.transform = 'scale(1)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});