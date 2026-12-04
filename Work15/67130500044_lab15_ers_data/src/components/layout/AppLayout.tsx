import { Outlet, useNavigation } from "react-router";
import AppHeader from "./AppHeader";
import LoadingScreen from "../LoadingScreen";

export default function AppLayout() {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";
  return (
    <div className="app-shell">
      <AppHeader />
      <main className="app-main">
        {isLoading && <LoadingScreen />}
        <Outlet />
      </main>
    </div>
  );
}
