-- داده‌های نمایشی رابط کاربری
-- قیمت‌های عددی قدیمی و موجودی‌های این فایل نمونه‌اند؛ پیش از فعال‌سازی فروش باید با اطلاعات روز جایگزین شوند.
USE qasre_janome;

INSERT INTO categories (id, name, slug, description, sort_order, is_active) VALUES
(1, 'چرخ خیاطی خانگی', 'home', 'چرخ‌های مناسب استفاده خانگی و پروژه‌های شخصی.', 1, 1),
(2, 'چرخ خیاطی صنعتی', 'industrial', 'دستگاه‌های صنعتی برای کارگاه‌ها و تولید.', 2, 1),
(3, 'چرخ سردوز', 'overlock', 'دستگاه‌های سردوز خانگی و صنعتی.', 3, 1),
(4, 'چرخ میان‌دوز', 'coverstitch', 'دستگاه‌های میان‌دوز و تخصصی.', 4, 1),
(5, 'دستگاه گلدوزی', 'embroidery', 'دستگاه‌های گلدوزی و طرح‌دوزی.', 5, 1),
(6, 'قطعات و لوازم جانبی', 'accessories', 'قطعات مصرفی، ابزار و لوازم نگهداری.', 6, 1)
ON DUPLICATE KEY UPDATE name = VALUES(name), description = VALUES(description), is_active = VALUES(is_active);

INSERT INTO brands (id, name, slug, logo, is_active) VALUES
(1, 'ژانومه', 'janome', 'assets/images/brand-janome.png', 1),
(2, 'جک', 'jack', 'assets/images/brand-jack.png', 1),
(3, 'مگی', 'maqi', 'assets/images/brand-maqi.png', 1),
(4, 'ارگان', 'organ', NULL, 1),
(5, 'کوشا', 'kousha', NULL, 1)
ON DUPLICATE KEY UPDATE name = VALUES(name), logo = VALUES(logo), is_active = VALUES(is_active);

INSERT INTO products
(id, category_id, brand_id, slug, sku, name, model, summary, price, compare_at_price, stock, badge, image, specs_json, is_featured, is_active)
VALUES
(1, 1, 1, 'janome-5600', 'JAN-5600', 'چرخ خیاطی ژانومه مدل ۵۶۰۰', '5600', 'یک انتخاب خوش‌ساخت برای شروع و ادامه خیاطی در خانه؛ مشخصات فنی کامل را پیش از خرید با کارشناس بررسی کنید.', 14000000, NULL, 4, 'انتخاب محبوب', 'assets/images/janome-5600.jpg', JSON_OBJECT('نوع دستگاه','خانگی','برند','ژانومه','مدل','5600','تعداد طرح دوخت','ثبت نشده','سرعت دوخت','ثبت نشده'), 1, 1),
(2, 1, 1, 'janome-6000', 'JAN-6000', 'چرخ خیاطی ژانومه مدل ۶۰۰۰', '6000', 'مدل خانگی ژانومه برای استفاده روزمره؛ پیش از سفارش، موجودی و اقلام همراه را استعلام کنید.', 18000000, NULL, 3, 'خانگی', 'assets/images/janome-6000.jpg', JSON_OBJECT('نوع دستگاه','خانگی','برند','ژانومه','مدل','6000','تعداد طرح دوخت','ثبت نشده','سرعت دوخت','ثبت نشده'), 1, 1),
(3, 1, 1, 'janome-7000', 'JAN-7000', 'چرخ خیاطی ژانومه مدل ۷۰۰۰', '7000', 'برای مقایسه راحت‌تر، مدل و نیاز کاری خود را با مشخصات تأییدشده فروشگاه تطبیق دهید.', 22000000, NULL, 2, 'خانگی', 'assets/images/janome-7000.jpg', JSON_OBJECT('نوع دستگاه','خانگی','برند','ژانومه','مدل','7000','تعداد طرح دوخت','ثبت نشده','سرعت دوخت','ثبت نشده'), 1, 1),
(4, 1, 1, 'janome-625', 'JAN-625', 'چرخ خیاطی ژانومه مدل ۶۲۵', '625', 'مدل خانگی ژانومه؛ برای اطمینان از تناسب دستگاه با پارچه و نوع استفاده، مشاوره بگیرید.', 13000000, NULL, 5, 'خانگی', 'assets/images/janome-625.jpg', JSON_OBJECT('نوع دستگاه','خانگی','برند','ژانومه','مدل','625','تعداد طرح دوخت','ثبت نشده','سرعت دوخت','ثبت نشده'), 1, 1),
(5, 1, 1, 'janome-802', 'JAN-802', 'چرخ خیاطی ژانومه مدل ۸۰۲', '802', 'مدل خانگی ژانومه؛ قیمت و موجودی نمونه هستند و قبل از ثبت سفارش باید تأیید شوند.', 26000000, NULL, 2, 'خانگی', 'assets/images/janome-802.jpg', JSON_OBJECT('نوع دستگاه','خانگی','برند','ژانومه','مدل','802','تعداد طرح دوخت','ثبت نشده','سرعت دوخت','ثبت نشده'), 0, 1),
(6, 2, 2, 'jack-a5e', 'JACK-A5E', 'چرخ راسته‌دوز جک مدل A5E', 'A5E', 'چرخ صنعتی راسته‌دوز؛ برای دریافت قیمت روز و تطبیق با حجم تولید، با کارشناس فروش هماهنگ کنید.', 0, NULL, NULL, 'صنعتی', 'assets/images/jack-a5e.png', JSON_OBJECT('نوع دستگاه','صنعتی / راسته‌دوز','برند','جک','مدل','A5E','نوع موتور','برای استعلام','سرعت دوخت','برای استعلام'), 1, 1),
(7, 3, 2, 'jack-c5s', 'JACK-C5S', 'چرخ سردوز جک مدل C5S', 'C5S', 'برای بررسی نوع سردوز و سازگاری دستگاه با خط تولید یا پارچه مورد استفاده، راهنمایی بگیرید.', 0, NULL, NULL, 'سردوز', 'assets/images/jack-c5s.png', JSON_OBJECT('نوع دستگاه','سردوز صنعتی','برند','جک','مدل','C5S','تعداد نخ','برای استعلام','نوع موتور','برای استعلام'), 0, 1),
(8, 3, 3, 'maqi-x5s', 'MAQI-X5S', 'چرخ سردوز مگی مدل X5S', 'X5S', 'مدل سردوز مگی؛ اطلاعات قیمت و موجودی را پیش از خرید از فروشگاه دریافت کنید.', 0, NULL, NULL, 'سردوز', 'assets/images/maqi-x5s.jpg', JSON_OBJECT('نوع دستگاه','سردوز','برند','مگی','مدل','X5S','تعداد نخ','برای استعلام'), 0, 1),
(9, 6, 4, 'organ-needle-14', 'ORG-14-5', 'سوزن ارگان سایز ۱۴ (بسته ۵ عددی)', 'Organ 14', 'قطعه مصرفی؛ پیش از سفارش، سایز سوزن و سازگاری آن با مدل دستگاه خود را تطبیق دهید.', 140000, NULL, 12, 'لوازم جانبی', 'assets/images/needle-organ-14.png', JSON_OBJECT('دسته‌بندی','سوزن چرخ خیاطی','برند','Organ','سایز','14','تعداد در بسته','5 عدد','سازگاری','با پشتیبانی بررسی شود'), 1, 1),
(10, 6, 5, 'sewing-machine-oil', 'KOUSHA-OIL-S', 'روغن چرخ خیاطی کوشا', 'Kousha', 'برای انتخاب روغن و روش نگهداری مناسب، دفترچه دستگاه و توصیه سازنده را بررسی کنید.', 80000, NULL, 8, 'نگهداری', 'assets/images/sewing-oil.png', JSON_OBJECT('دسته‌بندی','روغن نگهداری','برند','کوشا','سازگاری','بر اساس دفترچه دستگاه'), 0, 1)
ON DUPLICATE KEY UPDATE
category_id = VALUES(category_id), brand_id = VALUES(brand_id), sku = VALUES(sku), name = VALUES(name), model = VALUES(model), summary = VALUES(summary), price = VALUES(price), compare_at_price = VALUES(compare_at_price), stock = VALUES(stock), badge = VALUES(badge), image = VALUES(image), specs_json = VALUES(specs_json), is_featured = VALUES(is_featured), is_active = VALUES(is_active);
