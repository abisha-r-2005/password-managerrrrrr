
window.addEventListener('autofillRequest', (event) => {
  const credentials = event.detail;
  

  chrome.runtime.sendMessage({
    type: 'SEAMLESS_AUTOFILL',
    payload: credentials
  });
});