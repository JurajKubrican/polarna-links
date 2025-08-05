
import './App.css'
import { ApolloWrapper } from './lib/apollo-wrapper'
import LinksList from './components/links-list'

function App() {
  return (
    <div>
      <div className="container">
        {/* Header with logo */}
        <header className="header">
          <a href="/" className="logo">polarna links</a>
        </header>
        
        {/* Main content */}
        <main className="main-content">
          <ApolloWrapper>
            <LinksList />
          </ApolloWrapper>
        </main>
      </div>
    </div>
  )
}

export default App
