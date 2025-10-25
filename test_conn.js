// test_conn.js
const net = require('net');
const dns = require('dns');

const HOST = 'smtp.gmail.com';
const PORT = 587;

console.log(`Attempting to resolve ${HOST}...`);

// Explicitly resolve IPv4 first
dns.lookup(HOST, { family: 4 }, (err, addressV4, familyV4) => {
    if (err) {
        console.error(`Error resolving IPv4 address for ${HOST}:`, err);
        // If IPv4 fails, let's try IPv6 just for comparison
        tryIPv6();
        return;
    }

    console.log(`IPv4 address found: ${addressV4} (Family: ${familyV4})`);
    console.log(`Attempting to connect to ${addressV4}:${PORT} (IPv4)...`);

    const socketV4 = new net.Socket();
    socketV4.setTimeout(10000); // 10 second timeout

    socketV4.connect(PORT, addressV4, () => {
        console.log(`✅ SUCCESS: Connected to ${HOST}:${PORT} via IPv4 (${addressV4})`);
        socketV4.end(); // Close the connection
        // No need to try IPv6 if IPv4 worked
    });

    socketV4.on('timeout', () => {
        console.error(`❌ TIMEOUT: Connection attempt to ${HOST}:${PORT} via IPv4 (${addressV4}) timed out.`);
        socketV4.destroy();
        tryIPv6(); // Try IPv6 if IPv4 timed out
    });

    socketV4.on('error', (err) => {
        console.error(`❌ ERROR: Connection attempt to ${HOST}:${PORT} via IPv4 (${addressV4}) failed:`, err.code);
        tryIPv6(); // Try IPv6 if IPv4 had an error
    });
});

function tryIPv6() {
     dns.lookup(HOST, { family: 6 }, (err, addressV6, familyV6) => {
         if (err) {
             console.error(`Error resolving IPv6 address for ${HOST}:`, err);
             return;
         }
         console.log(`IPv6 address found: ${addressV6} (Family: ${familyV6})`);
         console.log(`Attempting to connect to [${addressV6}]:${PORT} (IPv6)...`);

         const socketV6 = new net.Socket();
         socketV6.setTimeout(10000); // 10 second timeout

         socketV6.connect(PORT, addressV6, () => {
             console.log(`✅ SUCCESS: Connected to ${HOST}:${PORT} via IPv6 ([${addressV6}])`);
             socketV6.end();
         });

         socketV6.on('timeout', () => {
             console.error(`❌ TIMEOUT: Connection attempt to ${HOST}:${PORT} via IPv6 ([${addressV6}]) timed out.`);
             socketV6.destroy();
         });

         socketV6.on('error', (err) => {
             console.error(`❌ ERROR: Connection attempt to ${HOST}:${PORT} via IPv6 ([${addressV6}]) failed:`, err.code);
         });
     });
}