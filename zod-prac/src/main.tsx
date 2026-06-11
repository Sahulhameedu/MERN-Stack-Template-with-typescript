import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "./store";
import { AppRouter } from "./router";
import { Spinner } from "./components/ui/Spinner";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {/* Redux store + persistence */}
    <Provider store={store}>
      {/* PersistGate delays rendering until rehydration is complete */}
      <PersistGate
        loading={
          <div className="flex h-screen items-center justify-center">
            <Spinner size="lg" label="Restoring session…" />
          </div>
        }
        persistor={persistor}
      >
        <AppRouter />
      </PersistGate>
    </Provider>
  </React.StrictMode>
);
