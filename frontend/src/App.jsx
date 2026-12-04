/**
 * @file App.jsx
 * @overview Production app shell, skip navigation, dashboard, footer, and back-to-top control.
 * @tableOfContents App() — Compose responsive application layout and landmarks.
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
import AppHeader from "./components/AppHeader.jsx";
import Sidebar from "./components/Sidebar.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import AppFooter from "./components/AppFooter.jsx";
import BackToTop from "./components/BackToTop.jsx";
import "./styles/app.css";
import "./styles/workflow.css";
/**
 * Compose the responsive production user interface.
 *
 * @returns {JSX.Element} Application with navigation, workspaces, and footer.
 * @notes Processing flow: accessibility skip link -> header -> navigation -> dashboard -> footer.
 */
export default function App() {
  return <div className="app"><a className="skip-link" href="#main-content">Skip to main content</a><AppHeader/><div className="app__shell"><Sidebar/><main className="app__main" id="main-content"><DashboardPage/></main></div><AppFooter/><BackToTop/></div>;
}
