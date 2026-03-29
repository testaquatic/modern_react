import { CssBaseline, ThemeProvider } from "@mui/material";
import "./App.css";
import MaterialBasic from "./component/MaterialBasic";
import MaterialDrawer from "./component/MaterialDrawer";
import MaterialGrid from "./component/MaterialGrid";
import theme from "./component/theme";
import MaterialMode from "./component/MaterialMode";
import FormMui from "./component/FormMui";

function App() {
  return (
    <>
      <ThemeProvider theme={theme}>
        <MaterialBasic />
        <CssBaseline />
      </ThemeProvider>
      <MaterialDrawer />
      <MaterialGrid />
      <MaterialMode />
      <FormMui />
    </>
  );
}

export default App;
