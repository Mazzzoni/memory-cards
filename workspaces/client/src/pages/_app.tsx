import { AppProps } from 'next/app';
import Head from 'next/head';
import Script from 'next/script';
import { useRouter } from 'next/router';
import { MantineProvider } from '@mantine/core';
import { RecoilRoot } from 'recoil';
import { SocketManagerProvider } from '@components/websocket/SocketManagerProvider';
import { NotificationsProvider } from '@mantine/notifications';
import { analyticsEnabled, plausibleDomain, plausibleUrl } from '@utils/analytics';

import '@styles/main.css';
import 'react-toastify/dist/ReactToastify.css';

const siteUrl = 'https://memory-cards.mazz.lol';

export default function _App(props: AppProps) {
  const {Component, pageProps} = props;
  const router = useRouter();

  // Self-referencing canonical without query string or hash, so lobby invite links (/?lobby=<id>)
  // point back to the home page. Error pages get no canonical.
  const isErrorPage = router.pathname === '/404' || router.pathname === '/_error';
  const canonicalPath = router.asPath.split(/[?#]/)[0] || '/';

  return (
    <RecoilRoot>
      <Head>
        <title>Memory Cards</title>
        <meta name="viewport" content="minimum-scale=1, initial-scale=1, width=device-width"/>
        <meta name="description" content="Play a memory card matching game in your browser, solo or against another player online."/>
        {!isErrorPage && <link rel="canonical" href={`${siteUrl}${canonicalPath}`}/>}
        <link rel="icon" href="/cards.svg"/>
      </Head>

      {analyticsEnabled && (
        <Script
          id="plausible-analytics"
          strategy="afterInteractive"
          src={`${plausibleUrl}/js/script.js`}
          data-domain={plausibleDomain}
          data-api={`${plausibleUrl}/api/event`}
        />
      )}

      <MantineProvider
        withGlobalStyles
        withNormalizeCSS
        emotionOptions={{
          key: 'mantine',
          prepend: false,
        }}
        theme={{
          colorScheme: 'dark',
          radius: {
            xs: 1,
            sm: 1,
            md: 1,
            lg: 1,
            xl: 1,
          },
        }}
      >
        <NotificationsProvider
          position="top-right"
          limit={15}
        >
          <SocketManagerProvider>
            <Component {...pageProps} />
          </SocketManagerProvider>
        </NotificationsProvider>
      </MantineProvider>
    </RecoilRoot>
  );
}
