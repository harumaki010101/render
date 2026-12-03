self.addEventListener('paymentrequest', (event) => {
  event.respondWith(new Promise((resolve) => {
    const targetUrl = (event.methodData && event.methodData[0] && event.methodData[0].data && event.methodData[0].data.url)
      ? event.methodData[0].data.url
      : 'https://onrender.com';
    event.openWindow(targetUrl);
  }));
});
