import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import Search from './pages/Search';
import Stats from './pages/Stats';
import HireChart from './pages/HireChart';
import CarAvailability from './pages/CarAvailability';
import LiveCar from './pages/LiveCar';
import Earning from './pages/Earning';
import Cars from './pages/Cars';

function DashboardPage() {
  return (
    <BrowserRouter>
      <Layout>
        <div className="p-8">
          {/* Barre de recherche et notification */}
            <Search />
          <Routes>
            <Route
              path="/"
              element={
                <div className="grid grid-cols-1 gap-6 mt-6 lg:grid-cols-3">
                  <div className="lg:col-span-1">
                    <Stats />
                    <HireChart />
                  </div>
                  <div className="bg-white lg:col-span-2 with-50">
                    <div className="shadow-xl">
                      <CarAvailability />
                    </div>
                    <div className="shadow-xl">
                      <LiveCar />
                    </div>
                    <div className="shadow-xl">
                      <Earning />
                    </div>
                  </div>
                </div>
              }
            />

            <Route path="/cars" element={<Cars />} />
            <Route path="/earnings" element={<Earning />} />
            <Route path="/availability" element={<CarAvailability />} />
            <Route path="/stats" element={<Stats />} />
          </Routes>
        </div>
      </Layout>
    </BrowserRouter>
  );
}

export default DashboardPage;