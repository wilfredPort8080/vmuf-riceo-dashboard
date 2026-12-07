import { Toaster } from "react-hot-toast";

const ToasterNotification = () => {
  return (
    <Toaster
      position="top-center"
      gutter={12}
      toastOptions={{
        success: { duration: 5000 },
        error: { duration: 5000 },
        style: {
          fontSize: "16px",
          maxWidth: "500px",
          padding: "16px 24px",
          backgroundColor: "var(--color-grey-0)",
          color: "var(--color-grey-700)",
        },
      }}
    />
  );
};

export default ToasterNotification;
