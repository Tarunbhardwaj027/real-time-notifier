const EventEmitter = require('events');

class NotificationSystem extends EventEmitter {}

const notifier = new NotificationSystem();

// Listeners for userLoggedIn
notifier.on('userLoggedIn', (username) => {
  console.log(`> User ${username} logged in`);
});
notifier.on('userLoggedIn', (username) => {
  console.log(`> Notification sent to ${username}`);
});

// Listener for messageReceived
notifier.on('messageReceived', (from, message) => {
  console.log(`> Message from ${from}: "${message}"`);
});

// Listeners for dataSynced
notifier.on('dataSynced', () => {
  console.log('> Data sync complete');
});
notifier.on('dataSynced', () => {
  console.log('> Logging: Data sync event handled');
});

// Simulate event sequence
function simulateSystem() {
  setTimeout(() => {
    notifier.emit('userLoggedIn', 'John');

    setTimeout(() => {
      notifier.emit('messageReceived', 'Alice', 'Welcome to the system, John!');

      setTimeout(() => {
        console.log('> Syncing user data...');
        setTimeout(() => {
          notifier.emit('dataSynced');
        }, 1000);
      }, 1000);
    }, 1000);
  }, 1000);
}

simulateSystem();
