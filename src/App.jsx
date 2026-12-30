import AppRouter from './routes/AppRouter'
import ErrorBoundary from './components/common/ErrorBoundary'
import ScrollToTop from './components/common/ScrollToTop'

const App = () => {
  return (
    <ErrorBoundary>
      <ScrollToTop />
      <AppRouter />
    </ErrorBoundary>
  )
}

export default App
