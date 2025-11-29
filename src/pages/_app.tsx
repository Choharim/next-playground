import { useState } from 'react'
import { Provider as ReduxStoreProvider } from 'react-redux'

import GlobalStyleProvider from '@/styles/GlobalStyleProvider'
import { AppPropsWithLayout } from '@/shared/types/layout'
import { wrapper } from '@/services/redux/store'

import ErrorBoundary from '@/components/ErrorBoundary'
import ToastPortal from '@/components/Toast/ToastPortal'
import { getLayout } from '@/components/Layout'

function App({ Component, ...appProps }: AppPropsWithLayout) {
  const { store, props } = wrapper.useWrappedStore(appProps)
  const { pageProps } = props
  const _getLayout = Component.getLayout || getLayout

  return (
    <>
      <GlobalStyleProvider>
        <ReduxStoreProvider store={store}>
          <ErrorBoundary fallback={<div>서버 에러</div>}>
            {_getLayout(<Component {...pageProps} />, pageProps)}
            <ToastPortal />
          </ErrorBoundary>
        </ReduxStoreProvider>
      </GlobalStyleProvider>
    </>
  )
}

export default App
