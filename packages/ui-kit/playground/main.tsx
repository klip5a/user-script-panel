import { render } from "preact";
import "../src/style.css";
import { AppDev } from "./App.dev";

render(<AppDev />, document.getElementById("app")!);
