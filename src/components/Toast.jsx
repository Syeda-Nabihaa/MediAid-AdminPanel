import { toast } from "react-toastify";

const toastStyle = {
  style: {
    color: "#199A8E",
    background: "#fff",
    // border: "1px solid #199A8E",
    // borderRadius: "10px",
  },
};

export const showSuccess = (message) => {
  toast.success(message, {
    ...toastStyle,
    icon: "✅",
  });
};

export const showError = (message) => {
  toast.error(message, {
    style: {
      color: "#DC2626",
      background: "#fff",
    },
    icon: "❌",
  });
};

export const showWarning = (message) => {
  toast.warning(message, {
    style: {
      color: "#D97706",
      background: "#fff",
    },
    icon: "⚠️",
  });
};

export const showInfo = (message) => {
  toast.info(message, {
    style: {
      color: "#2563EB",
      background: "#fff",
    },
    icon: "ℹ️",
  });
};
