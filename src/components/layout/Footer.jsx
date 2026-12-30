import {
  FaInstagram,
  FaXTwitter,
  FaWhatsapp,
  FaSnapchat,
} from "react-icons/fa6";
import PageWrapper from "../common/PageWrapper";
import { Link } from "react-router";

const Footer = () => {
  const linkClass = "text-white no-underline hover:underline";

  return (
    <footer className="bg-[#970D0D] text-white text-sm font-sans max-w-full" dir="rtl">
      <PageWrapper>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 text-center md:text-right mb-6">
          <div className="md:col-span-1">
            <img
              src="/assets/common/whitelogo.webp"
              alt="Foody Logo"
              className="w-24 mx-auto md:mx-0 mb-2"
            />
            <p className="text-xs leading-relaxed text-justify md:text-right">
              منصة فودي هي قاعدة بيانات للمطاعم والمتاجر بالمملكة العربية
              السعودية وهي عبارة عن منصة اجتماعية تهدف لتقديم تغطية تفصيلية
              وشاملة للمنتجات والخدمات والعروض التي تقدمها أشهر المطاعم
              والكافيهات وتعكس كل ما هو مهم للمستهلك من المميزات (نقطة البيع)
              وخدماتهم. وتسهل المنصة على استكشاف الطعام والمقارنات وتسريع من
              قرار الشراء.
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-2">الرئيسية</h3>
            <ul className="space-y-3">
              <li><Link to="/user-profile" className={linkClass}>حسابي</Link></li>
              <li><Link to="/favorites" className={linkClass}>المفضلة</Link></li>
              <li><Link to="/discount" className={linkClass}>العروض/الخصومات</Link></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="font-bold mb-2">من نحن</h3>
            <ul className="space-y-3">
              <li><Link to="/under-construction" className={linkClass}>إخلاء المسؤولية</Link></li>
              <li><Link to="/under-construction" className={linkClass}>سياسة الإستخدام</Link></li>
              <li><Link to="/under-construction" className={linkClass}>الشروط والأحكام</Link></li>
              <li><Link to="/under-construction" className={linkClass}>فريقنا</Link></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="font-bold mb-2">روابط سريعة</h3>
            <ul className="space-y-3">
              <li><Link to="/under-construction" className={linkClass}>المدونة</Link></li>
              <li><Link to="/under-construction" className={linkClass}>استطلاع الرأي</Link></li>
              <li><Link to="/under-construction" className={linkClass}>آخر الأخبار</Link></li>
              <li><Link to="/under-construction" className={linkClass}>مناسبات</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-2">تواصل معنا</h3>
            <p className="mb-4">تابعنا من خلال مواقع التواصل الاجتماعي</p>
            <div className="flex justify-center md:justify-start gap-3 text-lg">
              <div className="bg-white text-[#970D0D] p-2 rounded-md">
                <FaInstagram />
              </div>
              <div className="bg-white text-[#970D0D] p-2 rounded-md">
                <FaXTwitter />
              </div>
              <div className="bg-white text-[#970D0D] p-2 rounded-md">
                <FaSnapchat />
              </div>
              <div className="bg-white text-[#970D0D] p-2 rounded-md">
                <FaWhatsapp />
              </div>
            </div>
          </div>
        </div>

        <hr className="border-t border-white opacity-20 mb-4" />

        <div className="text-center py-4 text-xs" dir="rtl">
          © 2025 Foody . جميع الحقوق محفوظة
        </div>
      </PageWrapper>
    </footer>
  );
};

export default Footer;