import { createRoot } from "react-dom/client";

import "@fontsource-variable/rubik";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/600.css";
import { App } from "@/App";
import "@/index.css";

const container = document.getElementById("root");
const root = createRoot(container!);

root.render(<App />);
