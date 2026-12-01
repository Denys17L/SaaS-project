

import { useState } from "react";
import { NavLink, Routes, Route } from "react-router-dom";
import {
  LayoutDashboard,
  Wallet,
  ArrowLeftRight,
  Vote,
  History,
  Settings,
  Menu,
  X,
  Sun,
  Moon,
  Bell,
  GraduationCap,
  LogOut,
  UserRound,
} from "lucide-react";

import Dashboard from "./pages/Dashboard.tsx";
import BudgetPage from "./pages/BudgetPage";
import TransactionsPage from "./pages/TransactionsPage";
import ProposalsPage from "./pages/ProposalsPage.tsx";
import LedgerPage from "./pages/LedgerPage";

import { useClub } from "./store/ClubContext";

const navigation = [
  { label: "Dashboard", path: "/", icon: LayoutDashboard },
  { label: "Budżet", path: "/budzet", icon: Wallet },
  { label: "Transakcje", path: "/transakcje", icon: ArrowLeftRight },
  { label: "Propozycje", path: "/propozycje", icon: Vote },
  { label: "Historia zdarzeń", path: "/historia", icon: History },
];

export default function App() {
  const [dark, setDark] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const { me, setMe } = useClub();

  const appBackground = dark
    ? "bg-[#101D30] text-white"
    : "bg-[#F4F6FA] text-[#1D2939]";

  const sidebarBackground = dark
    ? "bg-[#142338] border-[#263A54]"
    : "bg-white border-gray-200";

  const headerBackground = dark
    ? "bg-[#142338] border-[#263A54]"
    : "bg-white border-gray-200";

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
      isActive
        ? "bg-[#1D3B64] text-white shadow-sm"
        : dark
          ? "text-gray-400 hover:bg-[#20344D] hover:text-white"
          : "text-gray-600 hover:bg-gray-100 hover:text-[#1D3B64]"
    }`;

  function SidebarContent() {
    return (
      <>
        <div className="flex h-20 items-center gap-3 border-b border-inherit px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1D3B64] text-white">
            <GraduationCap size={23} />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">
              CampusDAO
            </h1>
            <p className="text-xs text-gray-400">
              Student Organization
            </p>
          </div>
        </div>

        <div className="px-4 pt-7">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            Menu główne
          </p>

          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={() => setMobileMenu(false)}
                  className={linkClass}
                >
                  <Icon size={19} />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto p-4">
          <div
            className={`rounded-xl p-4 ${
              dark ? "bg-[#20344D]" : "bg-gray-50"
            }`}
          >
            <p className="text-xs font-semibold">
              Tryb demonstracyjny
            </p>
            <p className="mt-1 text-xs leading-5 text-gray-400">
              Blockchain i głosowania są symulowane lokalnie.
            </p>
          </div>
        </div>
      </>
    );
  }

  return (
    <div className={`min-h-screen ${appBackground}`}>
      {/* Desktop sidebar */}
      <aside
        className={`fixed left-0 top-0 z-30 hidden h-screen w-64 flex-col border-r md:flex ${sidebarBackground}`}
      >
        <SidebarContent />
      </aside>

      {/* Mobile sidebar */}
      {mobileMenu && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileMenu(false)}
          />
          <aside
            className={`absolute left-0 top-0 flex h-full w-72 flex-col border-r ${sidebarBackground}`}
          >
            <div className="flex justify-end p-3">
              <button onClick={() => setMobileMenu(false)}>
                <X size={22} />
              </button>
            </div>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main area */}
      <div className="min-h-screen md:ml-64">
        <header
          className={`sticky top-0 z-20 flex h-20 items-center justify-between border-b px-4 sm:px-7 ${headerBackground}`}
        >
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenu(true)}
              className="rounded-lg p-2 hover:bg-gray-500/10 md:hidden"
            >
              <Menu size={22} />
            </button>

            <div>
              <p className="text-sm font-semibold">
                Koło Naukowe Informatyki
              </p>
              <p className="text-xs text-gray-400">
                CampusDAO / Panel organizacji
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <span className="hidden rounded-full bg-green-500/10 px-3 py-1.5 text-xs font-medium text-green-500 sm:block">
              Demo mode
            </span>

            <button
              className="rounded-xl p-2 hover:bg-gray-500/10"
              title="Powiadomienia"
            >
              <Bell size={19} />
            </button>

            <button
              onClick={() => setDark(!dark)}
              className="rounded-xl p-2 hover:bg-gray-500/10"
              title="Zmień motyw"
            >
              {dark ? <Sun size={19} /> : <Moon size={19} />}
            </button>

            <div className="hidden items-center gap-2 border-l border-gray-500/20 pl-4 sm:flex">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1D3B64] text-white">
                <UserRound size={18} />
              </div>

              <div className="hidden lg:block">
                <p className="text-sm font-semibold">
                  {me.role === "skarbnik"
                    ? "Skarbnik"
                    : me.role === "obserwator"
                      ? "Obserwator"
                      : "Członek"}
                </p>
                <p className="text-xs text-gray-400">
                  {me.address}
                </p>
              </div>
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-7 lg:p-8">
          <Routes>
            <Route
              path="/"
              element={<Dashboard dark={dark} />}
            />

            <Route
              path="/budzet"
              element={<BudgetPage dark={dark} />}
            />

            <Route
              path="/transakcje"
              element={<TransactionsPage dark={dark} />}
            />

            <Route
              path="/propozycje"
              element={<ProposalsPage dark={dark} />}
            />

            <Route
              path="/historia"
              element={<LedgerPage dark={dark} />}
            />


            <Route
              path="*"
              element={
                <div className="p-8 text-center">
                  Nie znaleziono strony.
                </div>
              }
            />
          </Routes>

          <footer className="mt-10 border-t border-gray-500/10 pt-5 text-center text-xs text-gray-400">
            CampusDAO © 2026 · Projekt demonstracyjny
          </footer>
        </main>
      </div>
    </div>
  );
}
