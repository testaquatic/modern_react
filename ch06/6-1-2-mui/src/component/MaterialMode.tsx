import {
  Button,
  createTheme,
  CssBaseline,
  ThemeProvider,
  useMediaQuery,
  type PaletteMode,
} from "@mui/material";
import { amber, grey } from "@mui/material/colors";
import { useCallback, useMemo, useState } from "react";

export default function MaterialMode() {
  const defaultMode = useMemo(
    () => (useMediaQuery("(prefers-color-scheme: dark)") ? "dark" : "light"),
    [],
  );

  const [mode, setMode] = useState<PaletteMode>(defaultMode);

  const toggleMode = useCallback(
    () => setMode((prev) => (prev === "light" ? "dark" : "light")),
    [setMode],
  );

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          ...(mode === "light"
            ? { primary: amber }
            : {
                primary: {
                  main: grey[500],
                  contrastText: "#fff",
                },
                background: {
                  default: grey[900],
                  paper: grey[900],
                },
              }),
        },
      }),
    [mode],
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Button variant="contained" onClick={toggleMode}>
        Mode {mode}
      </Button>
    </ThemeProvider>
  );
}
