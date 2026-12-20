import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { appStore, persistor } from "./app/store.js";
import { Toaster } from "@/components/ui/sonner";
import { useLoadUserQuery } from "./features/api/authApi";
import { ThemeProvider } from "./components/ThemeProvider";



createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={appStore}>
      <PersistGate loading={null} persistor={persistor}>
        <ThemeProvider>
          
            <App />
            <Toaster />
          
        </ThemeProvider>
      </PersistGate>
    </Provider>
  </StrictMode>
);
