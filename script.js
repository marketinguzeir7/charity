(() => {
  const config = window.CHARITY_CONFIG || {};
  const name = config.siteName || 'Community Project';
  document.querySelectorAll('[data-site-name]').forEach(el => el.textContent = name);
  const email = config.contactEmail || 'hello@yourcharity.org';
  document.querySelectorAll('[data-email]').forEach(el => { el.href = `mailto:${email}`; el.textContent = 'Contact'; });
  document.getElementById('year').textContent = new Date().getFullYear();

  let amount = 250;
  let frequency = 'once';
  const amountButtons = [...document.querySelectorAll('.amount')];
  const custom = document.getElementById('custom-amount');
  const message = document.getElementById('form-message');
  amountButtons.forEach(btn => btn.addEventListener('click', () => {
    amount = Number(btn.dataset.amount); custom.value = '';
    amountButtons.forEach(b => b.classList.toggle('active', b === btn)); message.textContent = '';
  }));
  custom.addEventListener('input', () => {
    amount = Number(custom.value); amountButtons.forEach(b => b.classList.remove('active')); message.textContent = '';
  });
  document.querySelectorAll('.frequency').forEach(btn => btn.addEventListener('click', () => {
    frequency = btn.dataset.frequency;
    document.querySelectorAll('.frequency').forEach(b => b.classList.toggle('active', b === btn));
  }));
  document.getElementById('donate-button').addEventListener('click', () => {
    if (!Number.isFinite(amount) || amount < 1) { message.textContent = 'Please enter a valid donation amount.'; return; }
    const paymentUrl = config.paymentUrl || '';
    if (!paymentUrl || paymentUrl.includes('https://opinamoneyfrica.online/pay/f9bc4fb8-ea7b-44b0-83a1-799727e3ddc3')) {
      message.textContent = 'The donation form is ready. Add your payment link in config.js to accept donations.'; return;
    }
    const url = paymentUrl.replace('{amount}', encodeURIComponent(amount)).replace('{frequency}', encodeURIComponent(frequency));
    window.location.href = url;
  });
})();
