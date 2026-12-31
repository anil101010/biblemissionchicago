import '@fontsource-variable/dm-sans/wght.css';
import '@fontsource-variable/lora/wght.css';
import '@fontsource-variable/lora/wght-italic.css';
import './style.css';

export const metadata = {
  title: 'Bible Mission Chicago | Telugu Christian Fellowship',
  description: 'Discover Bible Mission Chicago, our Telugu Christian heritage in Andhra Pradesh, and our life of prayer and fellowship in Jesus Christ.'
};

export default function Layout({children}) {
  return <html lang="en"><body>{children}</body></html>;
}
