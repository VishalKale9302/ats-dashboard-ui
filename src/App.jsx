import AppRoutes from "./routes/AppRoutes";
import { DarkModeProvider } from "./context/DarkModeContext";

function App() {
  return (
    <DarkModeProvider>
      <AppRoutes />
    </DarkModeProvider>
  );
}

export default App;