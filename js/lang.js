/* js/lang.js
   Persian (default) / English switch for the whole site.
   Your HTML keeps its English text. In Persian mode this script swaps each
   text for the Persian version found in DICT below. */
(function () {
  'use strict';

  var STORAGE_KEY = 'site-lang';
  var DEFAULT_LANG = 'fa';
  var CURRENCY_FA = 'تومان';
  var ATTRS = ['alt', 'aria-label', 'title'];

  /* ---------- TRANSLATIONS: "English text exactly as in the HTML": "Persian text" ---------- */
  var DICT = {
    /* ---------- navigation ---------- */
    'Coffee': 'قهوه',
    'Iced Coffee': 'قهوه سرد',
    'Tea & Herbal': 'چای و دمنوش',
    'Cold Drinks': 'نوشیدنی سرد',
    'Milkshakes': 'شیک ها',
    'Toasts & Panini': 'تست و پنینی',
    'Our Info': ' اطلاعات ما',
    'Main navigation': 'ناوبری اصلی',
    'Menu categories': 'دسته‌بندی‌های منو',
    'Open navigation': 'باز کردن منو',
    'Back to home': 'بازگشت به صفحه اصلی',
    'Hot Drinks': 'نوشیدنی های گرم',

    /* ---------- homepage ---------- */
    'Coffee house · Tehran': 'کافه · تهران',
    'Good taste, fresh coffee': 'طعم خوب، قهوه تازه',
    'Kimia Gallery interior': 'فضای داخلی کیمیا گالری',
    'Welcome': 'خوش آمدید',
    'Moments worth enjoying.': 'لحظاتی که ارزش تجربه کردن دارند',
    'View the menu': 'مشاهده منو',
    'Reserve a table': 'رزرو میز',
    'Iran - Tehran - Velanjak · Open every day, 12:00 – 23:00': 'تهران - ولنجک · هر روز باز است، ۱۲:۰۰ تا ۲۳:۰۰',

    /* ---------- menu page: header ---------- */
    'Kimia Gallery — Menu': 'کیمیا گالری — منو',
    'Kimia Gallery, back to home': 'کیمیا گالری، بازگشت به صفحه اصلی',
    'Kimia Gallery emblem': 'نشان کیمیا گالری',

    /* ---------- coffee ---------- */
    'Espresso': 'اسپرسو',
    'A short, intense shot with thick crema and a clean, bittersweet finish.': 'یک شات کوتاه و پرمایه با کِرِمای غلیظ و پایانی تمیز و کمی تلخ و شیرین.',
    'Cappuccino': 'کاپوچینو',
    'Espresso under a cap of hot milk foam, dusted lightly with cocoa.': 'اسپرسو زیر لایه‌ای از فوم شیر داغ، با پاششی سبک از کاکائو.',
    'Latte': 'لاته',
    'Steamed milk poured over espresso, soft and milky with a gentle coffee backbone.': 'شیر بخارپز روی اسپرسو، نرم و شیری با ته‌مایه‌ای ملایم از قهوه.',
    'Cortado': 'کورتادو',
    'Espresso cut with a splash of warm milk, balanced and easy to drink.': 'اسپرسو با کمی شیر گرم، متعادل و دلنشین برای نوشیدن.',
    'Mocha': 'موکا',
    'Espresso and dark chocolate stirred into steamed milk, rich but not heavy.': 'اسپرسو و شکلات تلخ آمیخته با شیر بخارپز، پرمایه اما نه سنگین.',
    'Caramel Macchiato': 'کارامل ماکیاتو',
    'Milk first, espresso on top, and a thin ribbon of caramel through the foam.': 'اول شیر، سپس اسپرسو روی آن و رگه‌ای نازک از کارامل در دل فوم.',
    'Americano': 'آمریکانو',
    'Espresso lengthened with hot water, a clean cup that stays bright and bitter.': 'اسپرسو با آب داغ رقیق‌تر می‌شود، فنجانی تمیز با طعمی روشن و تلخ.',
    'Drip Coffee': 'قهوه دمی',
    'Brewed slowly through a paper filter, light-bodied and clear with a soft finish.': 'آرام از فیلتر کاغذی دم می‌شود، سبک و شفاف با پایانی نرم.',
    'Turkish Coffee': 'قهوه ترک',
    'Finely ground coffee simmered in a cezve, served strong with a little foam.': 'قهوه‌ی ریزآسیاب که در جَزوه دم می‌شود، غلیظ و با کمی کف سرو می‌شود.',
    'Hot Chocolate': 'هات چاکلت',
    'Steamed milk and melted dark chocolate, thick and warming, dusted with cocoa.': 'شیر بخارپز و شکلات تلخ ذوب‌شده، غلیظ و گرم، با کمی کاکائو رویش.',

    /* ---------- iced coffee ---------- */
    'Iced Americano': 'آیس آمریکانو',
    'Espresso and cold water over ice, sharp and refreshing.': 'اسپرسو و آب سرد روی یخ، تند و طراوت‌بخش.',
    'Iced Latte': 'آیس لاته',
    'Cold milk and espresso over ice, smooth and mild.': 'شیر سرد و اسپرسو روی یخ، نرم و ملایم.',
    'Iced Mocha': 'آیس موکا',
    'Chocolate, espresso and cold milk over ice, sweet without being syrupy.': 'شکلات، اسپرسو و شیر سرد روی یخ، شیرین اما بدون شربتی شدن.',
    'Iced Caramel Macchiato': 'آیس کارامل ماکیاتو',
    'Cold milk, espresso on top, and caramel running through the ice.': 'شیر سرد، اسپرسو روی آن و کاراملی که از لابه‌لای یخ جاری می‌شود.',

    /* ---------- tea and herbal ---------- */
    'Chai Masala': 'چای ماسالا',
    'Hot chai warmed with masala spice, a little peppery and fragrant.': 'چای داغ آمیخته با ادویه‌ی ماسالا، کمی فلفلی و خوش‌عطر.',
    'Black Tea': 'چای سیاه',
    'A clear amber cup, brisk and clean, the way tea should taste.': 'فنجانی شفاف به رنگ کهربا، تازه و تمیز، همان‌طور که چای باید باشد.',
    'Nabat Tea': 'چای نبات',
    'Saffron tea served with a stick of rock candy, fragrant and gently sweet.': 'چای زعفرانی همراه با نبات چوبی، خوش‌عطر و کمی شیرین.',
    'Kimias Tea service': 'سرویس چای کیمیا',
    'A pot of saffron tea for two, served with rock candy on the side.': 'قوری چای زعفرانی دو نفره، همراه با نبات در کنارش.',
    'Warm Milk': 'شیر گرم',
    'Plain warm milk, gentle and comforting on a cold evening.': 'شیر گرم ساده، ملایم و دلگرم‌کننده در یک شب سرد.',
    'Milk, Honey & Cinnamon': 'شیر، عسل و دارچین',
    'Warm milk sweetened with honey and steeped with a cinnamon stick.': 'شیر گرم که با عسل شیرین شده و با چوب دارچین دم کشیده است.',
    'Orange Blossom Tea': 'دمنوش بهار نارنج',
    'A light golden infusion with the soft scent of orange blossom.': 'دمنوشی طلایی و سبک با عطر ملایم بهار نارنج.',
    'Borage Tea': 'دمنوش گل گاوزبان',
    'Deep blue purple infusion, earthy and cooling with a mild bitterness at the end.': 'دمنوشی به رنگ آبی بنفش تیره، خاکی و خنک با تلخی ملایم در پایان.',
    'Neshat Herbal Tea': 'دمنوش نشاط',
    'The house blend of herbs and rose petals, warm and lightly floral.': 'ترکیب مخصوص کافه از گیاهان و گلبرگ‌های سرخ، گرم و کمی گل‌دار.',
    'Thyme, Ginger & Honey': 'دمنوش آویشن، زنجبیل و عسل',
    'Thyme and fresh ginger steeped together, sweetened with honey.': 'آویشن و زنجبیل تازه که با هم دم می‌کشند و با عسل شیرین می‌شوند.',
    'Pennyroyal Tea': 'دمنوش گل پونه',
    'Fresh pennyroyal leaves in hot water, minty and clean.': 'برگ‌های تازه‌ی پونه در آب داغ، نعنایی و پاک.',
    'Rose Petal Tea': 'دمنوش گل سرخ',
    'Dried rose petals steeped to a soft pink cup, delicate and fragrant.': 'گلبرگ‌های خشک سرخ دم‌کرده تا فنجانی صورتی ملایم، لطیف و خوش‌عطر.',
    'Persian Love Tea': 'دمنوش عشق ایرانی',
    'Rose, cardamom and saffron steeped into a warm cup, lightly sweetened with honey.': 'گل سرخ، هل و زعفران دم‌کرده در فنجانی گرم، کمی شیرین‌شده با عسل.',

    /* ---------- cold drinks ---------- */
    'Mojito': 'موهیتو',
    'Mint, lime and soda over ice, sharp and cooling.': 'نعنا، لیموترش و سودا روی یخ، تند و خنک‌کننده.',
    'Lemonade': 'لیموناد',
    'Fresh lemon juice and water with a little sugar, served cold.': 'آب لیموی تازه و آب با کمی شکر، سرد سرو می‌شود.',

    /* ---------- milkshakes ---------- */
    'Peanut Milkshake': 'میلک‌شیک بادام زمینی',
    'Blended with peanut butter, thick enough for a spoon, topped with crushed peanuts.': 'با کره‌ی بادام زمینی مخلوط شده، به‌قدری غلیظ که با قاشق خورده شود، رویش بادام زمینی خردشده.',
    'Nutella Milkshake': 'میلک‌شیک نوتلا',
    'Chocolate hazelnut blended with milk and ice cream, finished with cream.': 'شکلات فندقی مخلوط با شیر و بستنی، با خامه در پایان.',
    'Strawberry Milkshake': 'میلک‌شیک توت‌فرنگی',
    'Fresh strawberries, milk and ice cream, pale pink and creamy.': 'توت‌فرنگی تازه، شیر و بستنی، صورتی کم‌رنگ و خامه‌ای.',
    'Lotus Milkshake': 'میلک‌شیک لوتوس',
    'Caramelized biscuit blended into milk, tasting of burnt sugar and spice.': 'بیسکویت کاراملی مخلوط در شیر، با طعم شکر سوخته و ادویه.',
    'Vanilla Milkshake': 'میلک‌شیک وانیل',
    'Classic vanilla, cold and creamy, with real vanilla seeds.': 'وانیل کلاسیک، سرد و خامه‌ای، با دانه‌های واقعی وانیل.',
    'Banana Chocolate Milkshake': 'میلک‌شیک موز و شکلات',
    'Ripe banana and chocolate blended together, thick and sweet.': 'موز رسیده و شکلات که با هم مخلوط شده‌اند، غلیظ و شیرین.',
    'Banana Caramel Milkshake': 'میلک‌شیک موز و کارامل',
    'Banana and caramel blended with milk, sweet with a small pinch of salt.': 'موز و کارامل مخلوط با شیر، شیرین با نوک‌انگشتی نمک.',

    /* ---------- toasts and panini ---------- */
    'Nutella Banana Panini': 'پنینی نوتلا و موز',
    'Toasted panini with chocolate hazelnut and sliced banana.': 'پنینی تُست‌شده با شکلات فندقی و موز حلقه‌ای.',
    'Peanut Butter Banana Panini': 'پنینی کره بادام زمینی و موز',
    'Panini pressed with peanut butter and banana, warm and soft inside.': 'پنینی پرس‌شده با کره‌ی بادام زمینی و موز، از درون گرم و نرم.',
    'Cheese, Tomato & Cucumber Toast': 'تست پنیر، گوجه و خیار',
    'Melted cheese, fresh tomato and cucumber in toasted bread.': 'پنیر آب‌شده، گوجه‌ی تازه و خیار در نان تُست‌شده.',
    'Nutella Strawberry Panini': 'پنینی نوتلا و توت‌فرنگی',
    'Chocolate hazelnut and fresh strawberries, grilled until the spread softens.': 'شکلات فندقی و توت‌فرنگی تازه، گریل‌شده تا وقتی که شکلات نرم شود.',
    'Ham Toast': 'تست ژامبون',
    'Ham and melted cheese in toasted bread, simple and warm.': 'ژامبون و پنیر آب‌شده در نان تُست‌شده، ساده و گرم.',
    'Chicken Toast': 'تست مرغ',
    'Sliced chicken and melted cheese, pressed until the bread crisps.': 'مرغ ورقه‌ای و پنیر آب‌شده، پرس‌شده تا نان ترد شود.',
    'Beef Toast': 'تست گوشت',
    'Thin slices of beef with melting cheese in a toasted sandwich.': 'ورقه‌های نازک گوشت با پنیرِ در حال آب شدن در یک ساندویچ تُست‌شده.',
    'Turkey Toast': 'تست بوقلمون',
    'Turkey and cheese toasted together, light and savory.': 'بوقلمون و پنیر که با هم تُست می‌شوند، سبک و خوش‌طعم.',

    /* ---------- cakes and sweets ---------- */
    'Cakes & Sweets': 'کیک و شیرینی',
    'Carrot Cake': 'کیک هویج',
    'A moist spiced carrot cake with walnuts and cream cheese frosting.': 'کیک هویج ادویه‌دار و مرطوب با گردو و کرم پنیر خامه‌ای.',
    'Chocolate Cake': 'کیک شکلاتی',
    'Dark chocolate cake with a soft, molten center and cocoa dust on top.': 'کیک شکلات تلخ با مغز نرم و ذوب‌شده و پودر کاکائو رویش.',
    'Stuffed Cookie': 'کوکی مغزدار',
    'A soft chocolate cookie with a warm, melting center, best with coffee.': 'کوکی نرم شکلاتی با مغز گرم و ذوب‌شده، بهترین همراه قهوه.',

    /* ---------- reservations ---------- */
    'Velanjak, Daneshjoo Blvd, Golrizan Sq., Velanjak Commercial Complex, 2nd Floor, Units 106 & 107': 'ولنجک، بلوار دانشجو، میدان گلریزان، مجتمع تجاری ولنجک، طبقه دوم، پلاک ۱۰۶ و ۱۰۷',
    
    'CALL US': 'تماس با ما',

    /* ---------- gallery reel ---------- */
    'Photo gallery': 'گالری تصاویر',
    'Previous photo': 'تصویر قبلی',
    'Next photo': 'تصویر بعدی',
    'Photo 1': 'تصویر ۱',
    'Photo 2': 'تصویر ۲',
    'Photo 3': 'تصویر ۳',
    'Photo 4': 'تصویر ۴',
    'Photo 5': 'تصویر ۵',

    /* ---------- page titles and descriptions ---------- */
    'Kimia Gallery — Coffee House in Tehran': 'کیمیا گالری — کافه در تهران',
    'Out of Stock': 'ناموجود',
    'Kimia Gallery is a coffee house in Tehran serving fresh coffee, sandwiches, cakes and drinks in a calm, art-filled space.': 'کیمیا گالری کافه‌ای در تهران است که قهوه تازه، ساندویچ، کیک و نوشیدنی را در فضایی آرام و هنری سرو می‌کند.',
    'Menu | Kimia Gallery — Coffee, Tea, Milkshakes & Toasts': 'منو | کیمیا گالری — قهوه، چای، میلک‌شیک و تست',
    'Kimia Gallery menu in Tehran: espresso and iced coffee, Persian herbal teas, milkshakes, panini and toasts. Open every day, 12:00 – 23:00.': 'منوی کیمیا گالری در تهران: اسپرسو و قهوه سرد، دمنوش‌های ایرانی، میلک‌شیک، پنینی و تست. هر روز باز است، ۱۲:۰۰ تا ۲۳:۰۰.'
  };

  /* ---------- helpers ---------- */
  var DIGITS = '۰۱۲۳۴۵۶۷۸۹';
  function toFaDigits(s) { return String(s).replace(/\d/g, function (d) { return DIGITS.charAt(d); }); }
  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
  function getLang() { try { return localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG; } catch (e) { return DEFAULT_LANG; } }
  function saveLang(l) { try { localStorage.setItem(STORAGE_KEY, l); } catch (e) {} }

  function init() {
    var root = document.documentElement;
    var btn = document.getElementById('langBtn');

    /* every element that holds only text */
    var textEls = Array.prototype.filter.call(document.body.querySelectorAll('*'), function (el) {
      if (el.closest('[data-no-i18n], script, style, svg, noscript')) return false;
      return el.children.length === 0 && norm(el.textContent) !== '';
    });
    textEls.forEach(function (el) { el.setAttribute('data-en', norm(el.textContent)); });

    /* alt / aria-label / title attributes that have a translation */
    var attrEls = Array.prototype.filter.call(document.querySelectorAll('[alt],[aria-label],[title]'), function (el) {
      return !el.closest('[data-no-i18n]');
    });
    attrEls.forEach(function (el) {
      ATTRS.forEach(function (a) {
        var v = el.getAttribute(a);
        if (v && DICT[norm(v)]) el.setAttribute('data-en-' + a, norm(v));
      });
    });

    /* page title and description */
    var titleEn = document.title;
    var descEl = document.querySelector('meta[name="description"]');
    var descEn = descEl ? descEl.getAttribute('content') : '';

    function apply(lang) {
      var fa = lang === 'fa';
      root.lang = lang;
      root.dir = fa ? 'rtl' : 'ltr';

      textEls.forEach(function (el) {
        var en = el.getAttribute('data-en');
        if (!fa) { el.textContent = en; return; }

        if (el.closest('.item-price')) {                       /* prices */
          var num = en.replace(/[^\d.,]/g, '');
          el.textContent = num ? toFaDigits(num).replace(/,/g, '٬') + ' ' + CURRENCY_FA : en;
          return;
        }
        if (DICT[en]) {
          el.textContent = DICT[en];
        } else {
          el.textContent = en;
          if (/[A-Za-z]/.test(en) && window.console) console.warn('[lang.js] No Persian text for: "' + en + '"');
        }
      });

      attrEls.forEach(function (el) {
        ATTRS.forEach(function (a) {
          var en = el.getAttribute('data-en-' + a);
          if (en) el.setAttribute(a, fa ? DICT[en] : en);
        });
      });

      document.title = fa ? (DICT[titleEn] || titleEn) : titleEn;
      if (descEl) descEl.setAttribute('content', fa ? (DICT[descEn] || descEn) : descEn);

      if (btn) {
        btn.textContent = fa ? 'EN' : 'فا';
        btn.setAttribute('aria-label', fa ? 'Switch to English' : 'تغییر زبان به فارسی');
      }
      root.classList.remove('i18n-loading');
    }

    var current = getLang();
    apply(current);

    if (btn) {
      btn.addEventListener('click', function () {
        current = current === 'fa' ? 'en' : 'fa';
        saveLang(current);
        apply(current);
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
