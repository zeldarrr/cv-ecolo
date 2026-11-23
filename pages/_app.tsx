import type { AppProps } from 'next/app';
import '../cv/cv.css';

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}
