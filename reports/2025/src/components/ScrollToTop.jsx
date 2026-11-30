import { useEffect, useState } from 'react';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(document.documentElement.scrollTop > 100);
    onScroll();
    document.addEventListener('scroll', onScroll);
    return () => document.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      className="scroll-to-top rounded"
      href="#page-top"
      style={{ display: visible ? 'block' : 'none' }}
    >
      <i className="fas fa-angle-up"></i>
    </a>
  );
}

