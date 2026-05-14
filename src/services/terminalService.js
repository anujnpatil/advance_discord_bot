const readline = require('readline');

function setupTerminalInput(client) {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: 'BotTerminal> '
    });

    // Start prompting once the client is ready
    if (client.isReady()) {
        rl.prompt();
    } else {
        client.once('ready', () => {
            rl.prompt();
        });
    }

    rl.on('line', async (line) => {
        const input = line.trim();
        if (!input) {
            rl.prompt();
            return;
        }

        const args = input.split(/ +/);
        const command = args.shift().toLowerCase();

        if (command === 'send' || command === 'dm') {
            if (args.length < 2) {
                console.log('Usage: send <user_id> <message>');
            } else {
                const userId = args.shift();
                const message = args.join(' ');
                
                try {
                    const user = await client.users.fetch(userId);
                    if (user) {
                        await user.send(message);
                        console.log(`✅ Message sent to ${user.tag} (${userId}).`);
                    } else {
                        console.log(`❌ User with ID ${userId} not found.`);
                    }
                } catch (error) {
                    console.error(`❌ Failed to send message to ${userId}:`, error.message);
                }
            }
        } else if (command === 'help') {
            console.log('Available commands:');
            console.log('  send <user_id> <message> - Send a direct message to a user by ID');
            console.log('  dm <user_id> <message>   - Same as send');
        } else {
            console.log(`Unknown command: ${command}. Type "help" for available commands.`);
        }
        
        // Wait briefly to allow console output to finish before prompting again
        setTimeout(() => {
            rl.prompt();
        }, 100);
    }).on('close', () => {
        console.log('Terminal input closed.');
        process.exit(0);
    });
}

module.exports = { setupTerminalInput };
