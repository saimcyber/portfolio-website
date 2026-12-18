import "./App.css";
import MainContainer from "./components/MainContainer";
import { LoadingProvider } from "./context/LoadingProvider";

/**
 * The 3D cluster hero (components/Cluster) is no longer mounted: the light
 * redesign opens on a project diagram instead. Its store still backs the
 * terminal's `kubectl` commands.
 */
const App = () => (
  <LoadingProvider>
    <MainContainer />
  </LoadingProvider>
);

export default App;
