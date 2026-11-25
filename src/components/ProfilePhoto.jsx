import { useLanguage } from "../i18n/LanguageContext.jsx";
import { useState } from "react";
const profilePhotoPath = "/images/profile-photo-ono.jpg";
const altText = "Ido Carmi professional profile photo";
function ProfilePhoto({ variant = "default" }) {
  const { t } = useLanguage();
  const [isAvailable, setIsAvailable] = useState(true);
  return (
    <div className={`profile-photo-card ${variant}`}>
      {isAvailable ? (
        <img
          src={profilePhotoPath}
          alt={t(altText)}
          decoding="async"
          fetchPriority={variant === "hero-photo" ? "high" : "auto"}
          loading={variant === "hero-photo" ? "eager" : "lazy"}
          onError={() => setIsAvailable(false)}
        />
      ) : (
        <div
          className="profile-photo-fallback"
          role="img"
          aria-label={t(altText)}
        >
          <span>{t("IC")}</span>
          <p>{t("Profile photo")}</p>
        </div>
      )}
    </div>
  );
}
export default ProfilePhoto;
