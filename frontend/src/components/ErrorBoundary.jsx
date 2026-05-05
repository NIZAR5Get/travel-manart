// src/components/ErrorBoundary.jsx
import { Component } from 'react'
import { Link } from 'react-router-dom'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-cream flex items-center justify-center px-4">
          <div className="text-center max-w-md">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">⚠️</span>
            </div>
            <h1 className="font-display text-3xl font-bold text-navy-900 mb-3">
              Something went wrong
            </h1>
            <p className="text-navy-500 mb-2 leading-relaxed">
              An unexpected error occurred. Please try refreshing the page.
            </p>
            {import.meta.env.DEV && this.state.error && (
              <pre className="text-left bg-navy-900 text-red-300 rounded-xl p-4 text-xs
                              overflow-auto max-h-40 mb-6 mt-4">
                {this.state.error.toString()}
              </pre>
            )}
            <div className="flex gap-3 justify-center mt-6">
              <button
                onClick={() => { this.setState({ hasError: false, error: null }); window.location.reload() }}
                className="btn-primary !rounded-xl"
              >
                Refresh Page
              </button>
              <Link to="/" className="btn-secondary !rounded-xl">
                Go Home
              </Link>
            </div>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
