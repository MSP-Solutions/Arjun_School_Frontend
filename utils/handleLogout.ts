import { toast } from "react-hot-toast";
import { clearCookies } from "./cookies";

const handleLogout = () => {
  try {
    // Clear all cookies
    clearCookies();

    // Show success toast
    toast.dismiss(); // clear existing toasts
    toast.success("Logout successful!");

    // Reload page after short delay so user can see toast
    setTimeout(() => {
      window.location.reload();
    }, 500);
  } catch (error) {
    console.error(error);
    toast.error("Logout failed!");
  }
};
export default handleLogout;
