// Create the floating Play button
const btn = document.createElement('button');
btn.innerText = '▶ Play';
btn.id = 'imdb-play-floating-btn';

Object.assign(btn.style, {
  position: 'fixed',
  bottom: '32px',
  right: '32px',
  zIndex: '999999',
  backgroundColor: '#F5C518', // IMDB yellow
  color: '#000',
  border: 'none',
  borderRadius: '50px',
  padding: '14px 28px',
  fontSize: '16px',
  fontWeight: 'bold',
  fontFamily: 'Arial, sans-serif',
  cursor: 'pointer',
  boxShadow: '0 4px 20px rgba(0,0,0,0.35)',
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  transition: 'transform 0.15s ease, box-shadow 0.15s ease',
  userSelect: 'none',
});

// Hover effects
btn.addEventListener('mouseenter', () => {
  btn.style.transform = 'scale(1.07)';
  btn.style.boxShadow = '0 6px 28px rgba(0,0,0,0.45)';
});
btn.addEventListener('mouseleave', () => {
  btn.style.transform = 'scale(1)';
  btn.style.boxShadow = '0 4px 20px rgba(0,0,0,0.35)';
});

// Click: redirect to playimdb.com keeping the path
btn.addEventListener('click', () => {
  const current = window.location.href;
  const newUrl = current.replace(
    /^(https?:\/\/)(www\.)?imdb\.com/,
    '$1www.playimdb.com'
  );
  window.open(newUrl, '_blank');
});

document.body.appendChild(btn);
