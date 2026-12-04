(() => {
  const config = window.CHARITY_CONFIG || {};
  const name = config.siteName || 'Community Project';
  document.querySelectorAll('[data-site-name]').forEach(el => el.textContent = name);
  const email = config.contactEmail || 'hello@yourcharity.org';
  document.querySelectorAll('[data-email]').forEach(el => { el.href = `mailto:${email}`; el.textContent = 'Contact'; });
  document.getElementById('year').textContent = new Date().getFullYear();

  let amount = 200;
  let frequency = 'once';
  const amountButtons = [...document.querySelectorAll('.amount')];
  const message = document.getElementById('form-message');
  amountButtons.forEach(btn => btn.addEventListener('click', () => {
    amount = Number(btn.dataset.amount);
    amountButtons.forEach(b => b.classList.toggle('active', b === btn));
    message.textContent = '';
  }));
  document.querySelectorAll('.frequency').forEach(btn => btn.addEventListener('click', () => {
    frequency = btn.dataset.frequency;
    document.querySelectorAll('.frequency').forEach(b => b.classList.toggle('active', b === btn));
  }));
  document.getElementById('donate-button').addEventListener('click', () => {
    const paymentLinks = config.paymentLinks || {};
    const directUrl = paymentLinks[amount];
    if (directUrl) {
      window.location.href = directUrl;
      return;
    }
    const paymentUrl = config.paymentUrl || '';
    if (!paymentUrl || paymentUrl.includes('YOUR-PAYMENT-LINK-HERE')) {
      message.textContent = 'Please select a donation amount to continue.';
      return;
    }
    const url = paymentUrl.replace('{amount}', encodeURIComponent(amount)).replace('{frequency}', encodeURIComponent(frequency));
    window.location.href = url;
  });
})();
