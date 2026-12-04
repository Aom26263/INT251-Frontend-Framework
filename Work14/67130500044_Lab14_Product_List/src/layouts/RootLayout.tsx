import { Link, Outlet, useNavigation } from 'react-router';
import LoadingScreen from '../components/LoadingScreen';

export default function RootLayout() {
  const navigation = useNavigation();

  return (
    <div className="app">
      <header className="app-header">
        <Link to="/products">Product List</Link>
      </header>
      <main>
        {navigation.state === 'loading' && <LoadingScreen />}
        <Outlet />
      </main>
    </div>
  );
}
