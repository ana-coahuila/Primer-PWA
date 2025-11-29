//sw.js
console.log('SW cargado con éxito');

self.addEventListener('fetch', (currentEvent) => {
    console.log('Fetching', currentEvent);
});