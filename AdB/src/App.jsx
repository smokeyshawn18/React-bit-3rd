import AdvancedForm from "./components/AdvancedForm";
import RegistrationForm from "./components/Form";
import Header from "./components/Header";
import TaskManager from "./components/TaskManager";
import { ThemeProvider } from "./context/ThemeContext";

function App() {
  return (
    <ThemeProvider>
      <RegistrationForm />
    </ThemeProvider>
  );
}

export default App;
