import { useEffect, useState } from "react";
import apiClient from "../../utils/ApiClient";
import { FaUser, FaCity } from "react-icons/fa";
import { MdDateRange } from "react-icons/md";
import { RiUserSettingsLine } from "react-icons/ri";
import PageWrapper from "../common/PageWrapper";
import Spinner from "../shared/Loading/Spinner";
import { displaySaudiPhone } from "../../utils/phoneUtils";

const ROLE_LABELS = {
  CUSTOMER: "حساب عادي",
  BUSINESS: "حساب أعمال",
  ADMIN: "مدير",
};

const CITY_LABELS = {
  "Al-Kharj": "الخرج",
  "Al-Badayea": "البدائع",
  Riyadh: "الرياض",
  "Al-Qassim": "القصيم",
};

const UserProfile = () => {
  const [user, setUser] = useState({
    fullName: "",
    role: "",
    birthday: "",
    city: "",
    phone: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const res = await apiClient.get("/auth/me");
        setUser(
          res.data || {
            fullName: "",
            role: "",
            birthday: "",
          }
        );
      } catch (error) {
        console.error("Failed to fetch user:", error);
        // Fall back to cached user data so the page isn't blank
        try {
          const cached = JSON.parse(localStorage.getItem("user") || "null");
          if (cached) setUser(cached);
          else setError("فشل تحميل بيانات الملف الشخصي");
        } catch {
          setError("فشل تحميل بيانات الملف الشخصي");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading) {
    return (
      <PageWrapper>
        <Spinner className="py-24" />
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <div className="profile-info">
        <h2 className="text-3xl font-bold mb-8 text-right">الملف الشخصي</h2>

        {error && (
          <p className="text-primary-1 text-right mb-4">{error}</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Full Name */}
          <div>
            <label className="block mb-2 text-right font-medium">الاسم</label>
            <div className="flex flex-row-reverse items-center border rounded px-3 py-2">
              <FaUser className="ml-2 text-gray-500" />
              <input
                type="text"
                value={user.fullName || user.name || ""}
                className="flex-grow bg-transparent text-right outline-none"
                readOnly
              />
            </div>
          </div>

          {/* Account Type */}
          <div>
            <label className="block mb-2 text-right font-medium">
              نوع الحساب
            </label>
            <div className="flex flex-row-reverse items-center border rounded px-3 py-2 bg-gray-100">
              <RiUserSettingsLine className="ml-2 text-gray-500" />
              <input
                type="text"
                readOnly
                value={ROLE_LABELS[user.role] || user.role || ""}
                className="flex-grow bg-transparent text-right outline-none"
              />
            </div>
          </div>

          {/* Birth Date */}
          <div>
            <label className="block mb-2 text-right font-medium">
              تاريخ الميلاد
            </label>
            <div className="flex flex-row-reverse items-center border rounded px-3 py-2">
              <MdDateRange className="ml-2 text-gray-500" />
              <input
                type="date"
                value={(user.birthday && user.birthday.split("T")[0]) || ""}
                className="flex-grow bg-transparent text-right outline-none"
                readOnly
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="block mb-2 text-right font-medium">
              رقم الجوال
            </label>
            <div className="flex flex-row-reverse items-center border rounded px-3 py-2">
              <FaUser className="ml-2 text-gray-500" />
              <input
                type="text"
                value={displaySaudiPhone(user.phone || "")}
                placeholder="غير محدد"
                className="flex-grow bg-transparent text-right outline-none"
                readOnly
              />
            </div>
          </div>

          {/* City */}
          <div>
            <label className="block mb-2 text-right font-medium">المدينة</label>
            <div className="flex flex-row-reverse items-center border rounded px-3 py-2 bg-gray-100">
              <FaCity className="ml-2 text-gray-500" />
              <input
                type="text"
                value={
                  CITY_LABELS[user.city] || user.city || "غير محدد"
                }
                className="flex-grow bg-transparent text-right outline-none"
                readOnly
              />
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default UserProfile;
