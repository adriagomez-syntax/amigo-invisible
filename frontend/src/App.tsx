import { Route, Routes } from "react-router"
import ScrollTop from "./components/ScrollTop"
import useDocumentTitle from "./hooks/useDocumentTitle"
import Header from "./components/header/Header"
import Footer from "./components/footer/Footer"
import Legal from "./pages/legal/Legal"
import Terms from "./pages/legal/Terms"
import Privacy from "./pages/legal/Privacy"
import Main from "./pages/Main"
import useTheme from "./hooks/useTheme"
import { ThemeContext } from "./context/ThemeContext"
import { AdminAuthProvider } from "./context/AdminProvider"
import Admin from "./pages/admin/Admin"

export default function App() {

	useDocumentTitle()
	const { theme, toggleTheme } = useTheme()

	return (
		<div className="min-h-screen flex flex-col font-primary text-text text-sm bg-background transition duration-300">
			<ScrollTop />
			<ThemeContext value={{ theme: theme, toggleTheme: toggleTheme }}>
				<AdminAuthProvider>
					<Header />
					<Routes>
						<Route path="/admin" element={ <Admin /> } />
						<Route path="/legal" element={ <Legal /> } />
						<Route path="/terms" element={ <Terms /> } />
						<Route path="/privacy" element={ <Privacy /> } />
						<Route path="/check/:id" element={ <Main /> } />
						<Route path="/*" element={ <Main /> } />
					</Routes>
					<Footer />
				</AdminAuthProvider>
			</ThemeContext>
		</div>
	)
}