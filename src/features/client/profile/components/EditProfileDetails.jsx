import { Save, Shield, UserRoundCog } from "lucide-react";
import checkPasswordComplexity from "../../../../utils/passwordComplexity";
import { useEffect, useState } from "react";
import { profileService } from "../../../../services/profileService";
import Modal from "../../../../components/shared/Modal";

const egyptLocations = [
  {
    city: "Cairo",
    districts: [
      "New Cairo",
      "Fifth Settlement",
      "First Settlement",
      "Third Settlement",
      "Rehab City",
      "Madinaty",
      "Nasr City",
      "Heliopolis",
      "New Heliopolis",
      "Maadi",
      "Degla Maadi",
      "Zahraa El Maadi",
      "Zamalek",
      "Garden City",
      "Downtown Cairo",
      "Mohandessin",
      "Dokki",
      "Agouza",
      "Shubra",
      "Ain Shams",
      "El Marg",
      "Mokattam",
      "Katameya",
      "Sheraton",
      "Nozha",
      "Abbassia",
      "Helwan",
      "Obour City",
      "Shorouk City",
      "Badr City",
      "Capital Gardens",
      "New Administrative Capital",
    ],
  },
  {
    city: "Alexandria",
    districts: [
      "Smouha",
      "Sidi Gaber",
      "Roushdy",
      "Gleem",
      "San Stefano",
      "Stanley",
      "Sporting",
      "Camp Caesar",
      "Kafr Abdo",
      "Laurent",
      "Fleming",
      "Bolkly",
      "Miami",
      "Sidi Bishr",
      "Mandara",
      "Montaza",
      "Asafra",
      "Agami",
      "Borg El Arab",
      "King Mariout",
      "Moharram Bek",
      "Mansheya",
      "Attarin",
      "El Ibrahimia",
      "El Max",
      "Dekheila",
      "Gomrok",
    ],
  },
  {
    city: "Giza",
    districts: [
      "Sheikh Zayed",
      "6th of October",
      "Haram",
      "Faisal",
      "Dokki",
      "Mohandessin",
      "Agouza",
      "Smart Village",
      "Hadayek October",
      "Beverly Hills",
      "New Giza",
      "Hawamdeya",
    ],
  },
  {
    city: "Other Governorates",
    districts: [
      "New Mansoura",
      "Mansoura",
      "Tanta",
      "Zagazig",
      "Ismailia",
      "Suez",
      "Port Said",
      "Hurghada",
      "Sharm El Sheikh",
      "Damanhur",
      "Fayoum",
      "Beni Suef",
      "Minya",
      "Assiut",
      "Sohag",
      "Qena",
      "Luxor",
      "Aswan",
    ],
  },
];

const inputStyles =
  "w-full px-3.5 py-2.5 rounded-lg bg-neutral border border-gray-200 text-sm text-primary placeholder:text-gray-400 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition disabled:opacity-60 disabled:cursor-not-allowed";

const labelStyles = "block text-sm font-medium text-primary mb-1.5";

const contactMethods = ["Email Only", "Direct Call", "WhatsApp"];

const initialFormState = {
  fullName: "",
  email: "",
  phone: "",
  location: "",
  contactMethod: "Email Only",
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

function buildFormState(profile) {
  return {
    ...initialFormState,
    fullName: profile?.fullName || "",
    email: profile?.email || "",
    phone: profile?.phoneNumber || "",
    location: profile?.location || "",
    contactMethod: profile?.preferredContactMethod || "Email Only",
  };
}

function EditProfileDetails({ profile, onSaved, onError }) {
  const [formData, setFormData] = useState(() => buildFormState(profile));
  const [formError, setFormError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [passwordModal, setPasswordModal] = useState(null);
  const strength = checkPasswordComplexity(formData.newPassword);
  const passwordsMismatch =
    formData.confirmPassword.length > 0 &&
    formData.newPassword !== formData.confirmPassword;

  useEffect(() => {
    setFormData(buildFormState(profile));
    setFormError("");
  }, [profile]);

  const clearPasswordFields = () => {
    setFormData((prev) => ({
      ...prev,
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    }));
  };

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (formError) setFormError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSaving) return;

    const fullName = formData.fullName.trim();
    const email = formData.email.trim();
    if (!fullName || !email) {
      setFormError("Full name and email address are required.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    const wantsPasswordChange = Boolean(
      formData.currentPassword || formData.newPassword || formData.confirmPassword,
    );

    if (wantsPasswordChange) {
      if (!formData.currentPassword || !formData.newPassword || !formData.confirmPassword) {
        setFormError("Fill in current, new, and confirmation password to change your password.");
        return;
      }
      if (formData.newPassword !== formData.confirmPassword) {
        setFormError("New password and confirmation do not match.");
        return;
      }
      if (
        formData.newPassword.length < 8 ||
        !/[A-Z]/.test(formData.newPassword) ||
        !/[a-z]/.test(formData.newPassword) ||
        !/[0-9]/.test(formData.newPassword)
      ) {
        setFormError("New password must be at least 8 characters and include uppercase, lowercase, and a number.");
        return;
      }
    }

    try {
      setIsSaving(true);
      setFormError("");
      const updated = await profileService.updateProfile({
        fullName,
        email,
        phoneNumber: formData.phone.trim() || null,
        location: formData.location || null,
        preferredContactMethod: formData.contactMethod,
      });
      onSaved?.(updated);

      if (wantsPasswordChange) {
        try {
          await profileService.changePassword({
            currentPassword: formData.currentPassword,
            newPassword: formData.newPassword,
            confirmPassword: formData.confirmPassword,
          });
          clearPasswordFields();
          setPasswordModal({
            type: "success",
            title: "Password updated",
            message: "Your password was changed successfully.",
          });
        } catch (err) {
          setPasswordModal({
            type: "error",
            title: "Could not change password",
            message: err?.message || "Something went wrong while changing your password.",
          });
        }
      }
    } catch (err) {
      const message = err?.message || "Could not update your profile.";
      setFormError(message);
      onError?.(message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData(buildFormState(profile));
    setFormError("");
  };

  const closePasswordModal = () => {
    const wasSuccess = passwordModal?.type === "success";
    setPasswordModal(null);
    if (!wasSuccess) {
      clearPasswordFields();
    }
  };

  return (
    <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm">
      {/* Heading */}
      <header className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-gray-100">
        <div>
          <h2 className="text-xl font-semibold text-primary">
            Edit Profile Details
          </h2>
          <p className="text-sm text-subText mt-0.5">
            Update your public contact credentials for property inquiries
          </p>
        </div>
        <div className="p-2.5 rounded-xl bg-neutral text-primary shrink-0">
          <UserRoundCog size={20} />
        </div>
      </header>

      {/* Main Edit Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        {/* Basic Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="fullName" className={labelStyles}>
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              required
              value={formData.fullName}
              onChange={handleChange("fullName")}
              placeholder="e.g. Karim Mansour"
              className={inputStyles}
            />
          </div>

          <div>
            <label htmlFor="email" className={labelStyles}>
              Email Address
            </label>
            <input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange("email")}
              placeholder="e.g. example@gmail.com"
              className={inputStyles}
            />
          </div>

          <div>
            <label htmlFor="phone" className={labelStyles}>
              Egyptian Mobile Number
            </label>
            <input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange("phone")}
              placeholder="+20 122 233 3444"
              className={inputStyles}
            />
          </div>

          <div>
            <label htmlFor="location" className={labelStyles}>
              City / Primary District
            </label>
            <select
              id="location"
              value={formData.location}
              onChange={handleChange("location")}
              className={inputStyles}
            >
              <option value="">Select City &amp; District</option>
              {egyptLocations.map((location) => (
                <optgroup key={location.city} label={location.city}>
                  {location.districts.map((dis) => {
                    const value = `${location.city}, ${dis}`;
                    return (
                      <option key={`${location.city}-${dis}`} value={value}>
                        {value}
                      </option>
                    );
                  })}
                </optgroup>
              ))}
            </select>
          </div>
        </div>

        {/* Preferred Contact Method */}
        <fieldset>
          <legend className={labelStyles}>Preferred Contact Method</legend>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {contactMethods.map((method) => (
              <label
                key={method}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-neutral border border-gray-200 text-sm font-medium text-primary cursor-pointer hover:border-primary/50 has-checked:border-primary has-checked:bg-primary/5 transition"
              >
                <span>{method}</span>
                <input
                  type="radio"
                  name="contactMethod"
                  value={method}
                  checked={formData.contactMethod === method}
                  onChange={handleChange("contactMethod")}
                  className="accent-primary"
                />
              </label>
            ))}
          </div>
        </fieldset>

        {/* Change Password */}
        <div className="flex flex-col gap-4 pt-6 border-t border-gray-100">
          <header className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-primary">
                Security &amp; Change Password
              </h3>
              <p className="text-sm text-subText mt-0.5">
                Ensure your account is authenticated with a robust passkey.
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-neutral text-primary shrink-0">
              <Shield size={20} />
            </div>
          </header>

          <p className="text-xs text-subText">
            Leave these fields blank to keep your current password.
          </p>

          {/* Password Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label htmlFor="currentPassword" className={labelStyles}>
                Current Password
              </label>
              <input
                id="currentPassword"
                type="password"
                value={formData.currentPassword}
                onChange={handleChange("currentPassword")}
                placeholder="Current Password"
                className={inputStyles}
              />
            </div>

            <div>
              <label htmlFor="newPassword" className={labelStyles}>
                New Password
              </label>
              <input
                id="newPassword"
                type="password"
                value={formData.newPassword}
                onChange={handleChange("newPassword")}
                placeholder="New Password"
                className={inputStyles}
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className={labelStyles}>
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange("confirmPassword")}
                placeholder="Confirm Password"
                className={`${inputStyles} ${
                  passwordsMismatch
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500/10"
                    : ""
                }`}
              />
              {passwordsMismatch && (
                <span className="block text-xs text-red-600 font-medium mt-1">
                  Passwords do not match
                </span>
              )}
            </div>
          </div>

          {/* Password Complexity */}
          {formData.newPassword.length > 0 && (
            <div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${strength.color}`}
                  style={{ width: `${(strength.score / 5) * 100}%` }}
                />
              </div>
              <span className={`inline-block text-xs font-semibold mt-1.5 ${strength.text}`}>
                Password strength: {strength.label}
              </span>
            </div>
          )}

          {formError && (
            <p role="alert" className="text-sm font-medium text-red-600">
              {formError}
            </p>
          )}

          {/* Save + Cancel buttons */}
          <div className="flex flex-wrap justify-end items-center gap-3 pt-2">
            <button
              type="button"
              disabled={isSaving}
              onClick={handleCancel}
              className="px-5 py-2.5 text-sm font-medium text-subText border border-gray-200 rounded-lg hover:bg-neutral transition-colors disabled:opacity-60"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-primary hover:bg-tertiary rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <Save size={16} />
              <span>{isSaving ? "Saving..." : "Save Changes"}</span>
            </button>
          </div>
        </div>
      </form>

      <Modal
        open={Boolean(passwordModal)}
        title={passwordModal?.title || ""}
        onClose={closePasswordModal}
        maxWidth="max-w-md"
      >
        <p className={"text-sm " + (passwordModal?.type === "error" ? "text-red-700" : "text-subText")}>
          {passwordModal?.message}
        </p>
        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={closePasswordModal}
            className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-tertiary"
          >
            OK
          </button>
        </div>
      </Modal>
    </div>
  );
}

export default EditProfileDetails;
