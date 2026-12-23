const form = document.getElementById('consultation-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const writeInput = document.getElementById('Write');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const visitorName = nameInput.value.trim();
  const visitorEmail = emailInput.value.trim();
  const messageText = writeInput.value.trim();
  const to = 'euhardimon@gmail.com';

  const bodyLines = [
    visitorName ? `Name: ${visitorName}` : '',
    visitorEmail ? `Email: ${visitorEmail}` : '',
    '',
    messageText,
  ]
    .join('\n')
    .trim();

  const messageParams = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to,
    su: visitorName
      ? `Consultation request from ${visitorName}`
      : 'Consultation request',
    body: bodyLines,
  });

  const gmailUrl = `https://mail.google.com/mail/?${messageParams.toString()}`;
  window.open(gmailUrl, '_blank', 'noopener,noreferrer');
});