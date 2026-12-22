import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/theme.scss'
import './styles/index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router'
import './i18n'

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<BrowserRouter>
			<App />
		</BrowserRouter>
	</StrictMode>,
)
