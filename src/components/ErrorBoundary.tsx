import { Component, ErrorInfo, ReactElement, ReactNode } from 'react'
//TODO: 서버 에러는 최상위 errorboundary에서 처리.
interface Props {
  children?: ReactNode
  fallback?: ReactElement | null
}

interface State {
  hasError: boolean
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  }

  public static getDerivedStateFromError(): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true }
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo)
  }

  public render() {
    if (this.state.hasError) {
      return this.props.fallback || null
    }

    return this.props.children
  }
}

export default ErrorBoundary
