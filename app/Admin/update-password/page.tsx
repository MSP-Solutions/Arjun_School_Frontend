"use client";

import React, { useState } from "react";
import { axiosAuthInstance } from "@/utils/axiosinstance";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "react-hot-toast";
import { Eye, EyeOff } from "lucide-react";

/* -----------------------------
   Strong Password Validator
------------------------------ */
const isStrongPassword = (password: string) => {
  const strongPasswordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  return strongPasswordRegex.test(password);
};

/* -----------------------------
   Reusable Password Input
------------------------------ */
type PasswordInputProps = {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  show: boolean;
  setShow: React.Dispatch<React.SetStateAction<boolean>>;
  placeholder: string;
};

const PasswordInput = ({
  label,
  value,
  onChange,
  show,
  setShow,
  placeholder,
}: PasswordInputProps) => (
  <div className="mb-4">
    <label className="mb-1 block text-sm font-medium">{label}</label>
    <div className="relative">
      <Input
        type={show ? "text" : "password"}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required
        className="pr-10"
      />
      <button
        type="button"
        onClick={() => setShow((prev) => !prev)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
      >
        {show ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  </div>
);

/* -----------------------------
   Page Component
------------------------------ */
const Page = () => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();

    if (!isStrongPassword(newPassword)) {
      toast.error(
        "Password must be at least 8 characters and include uppercase, lowercase, number, and special character"
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("New password and confirm password do not match");
      return;
    }

    setLoading(true);

    axiosAuthInstance
      .post("/api/auth/update-password", {
        currentPassword,
        newPassword,
      })
      .then((res) => {
        toast.success(res.data?.message || "Password updated successfully");
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      })
      .catch((err) => {
        toast.error(
          err.response?.data?.message || "Failed to update password"
        );
      })
      .finally(() => setLoading(false));
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6 border-b pb-2 border-primary border-b-2">
        <h1 className="text-3xl font-bold text-primary">Manage Password</h1>
      </div>

      <div className="flex items-center justify-center bg-gray-100">
        <form
          onSubmit={handleUpdatePassword}
          className="w-full max-w-md rounded-2xl bg-white p-6 shadow-lg"
        >
          <h1 className="mb-6 text-center text-2xl font-semibold text-primary">
            Update Password
          </h1>

          <PasswordInput
            label="Current Password"
            placeholder="Enter current password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            show={showCurrent}
            setShow={setShowCurrent}
          />

          <PasswordInput
            label="New Password"
            placeholder="Enter new password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            show={showNew}
            setShow={setShowNew}
          />

          <p className="text-xs text-gray-500 mb-2">
            Password must be at least 8 characters and include uppercase,
            lowercase, number, and special character.
          </p>

          <PasswordInput
            label="Confirm Password"
            placeholder="Re-enter new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            show={showConfirm}
            setShow={setShowConfirm}
          />

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-white hover:opacity-90"
          >
            {loading ? "Updating..." : "Update Password"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Page;
