import { render } from "preact";
import "../src/style.css";
import { AppDev } from "./App.dev";

const appRoot = document.getElementById("app")!;

render(<AppDev />, appRoot);
