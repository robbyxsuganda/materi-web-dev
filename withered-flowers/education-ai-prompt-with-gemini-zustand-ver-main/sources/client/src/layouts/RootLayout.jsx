import { NavLink, Outlet } from "react-router";

const RootLayout = () => {
	return (
		<main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
			<nav className="max-w-4xl mx-auto mb-8 flex justify-between items-center">
				<NavLink
					to="/"
					className={({ isActive }) =>
						`text-slate-600 hover:underline ${isActive ? "animate-pulse font-semibold underline" : ""}`
					}
				>
					Zustand Version
				</NavLink>
				<NavLink
					to="/tanstack"
					className={({ isActive }) =>
						`text-slate-600 hover:underline ${isActive ? "animate-pulse font-semibold underline" : ""}`
					}
				>
					Tanstack Query Version
				</NavLink>
			</nav>
			<Outlet />
		</main>
	);
};

export default RootLayout;
