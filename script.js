const intro = document.getElementById('intro');
const output = document.getElementById('output');
const input = document.getElementById('input');
const terminal = document.getElementById('terminal');
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');
const typingSound = document.getElementById('typing-sound');
const enterSound = document.getElementById('enter-sound');

let commandHistory = [];
let historyIndex = -1;

let gameState = {
    active: false,
    number: 0,
    attempts: 0,
};

const welcomeMessage = `Welcome to my interactive portfolio!
Type 'help' to see the available commands.
`;

const commands = {
    help: `
Available commands:
  <span class="command">about</span>, <span class="command">bio</span> - Who I am
  <span class="command">skills</span>   - My skills
  <span class="command">projects</span> - My projects
  <span class="command">contact</span>  - How to reach me
  <span class="command">banner</span>   - Display a cool banner
  <span class="command">clear, cls</span>    - Clear the terminal
  <span class="command">theme</span>    - Change terminal theme (e.g., theme light)
  <span class="command">date</span>     - Display the current date
  <span class="command">neofetch</span>, <span class="command">eku</span> - Display system information
  <span class="command">quote</span>    - Fetch a random programming quote
  <span class="command">game</span>     - Play 'Guess the Number'
    `,
    about: `
<span class="response">Hello! I'm Ekansh Pratap Singh, a creative full-stack developer with a passion for building beautiful and functional web applications. I thrive on solving complex challenges and turning ideas into reality through clean and efficient code.</span>
    `,
    get bio() {
        return this.about;
    },
    skills: `
<span class="response">I have experience with the following technologies:</span>
- HTML, CSS, JavaScript
- React, Node.js, Express
- Python, Django
- SQL, MongoDB
- Git, Docker
    `,
    projects: `
<span class="response">Here are some of my projects:</span>
- <a href="#" class="link" target="_blank">Project 1</a>: A brief description of the project.
- <a href="#" class="link" target="_blank">Project 2</a>: A brief description of the project.
- <a href="#" class="link" target="_blank">Project 3</a>: A brief description of the project.
    `,
    contact: `
<span class="response">You can reach me at:</span>
- Email: <a href="mailto:ekanshprataps@gmail.com" class="link">ekanshprataps@gmail.com</a>
- LinkedIn: <a href="https://www.linkedin.com/in/ekanshsinghyt/" class="link" target="_blank">linkedin.com/in/ekanshsinghyt</a>
- GitHub: <a href="https://github.com/Ekanshps" class="link" target="_blank">github.com/Ekanshps</a>
- Instagram: <a href="https://www.instagram.com/ekansh.pratap/" class="link" target="_blank">instagram.com/ekansh.pratap</a>
    `,
    date: `<span class="response">${new Date().toDateString()}</span>`,
    theme: (args) => {
        if (args.length === 0) {
            return `<span class="error">Usage: theme [light|blue|green|dracula|solarized|amber|nord|monokai]</span>`;
        }
        const theme = args[0];
        const availableThemes = ['light', 'blue', 'green', 'dracula', 'solarized', 'amber', 'nord', 'monokai'];
        if (availableThemes.includes(theme)) {
            document.body.className = `theme-${theme}`;
            return `<span class="response">Theme changed to ${theme}</span>`;
        }
        return `<span class="error">Unknown theme: ${theme}. Available themes: ${availableThemes.join(', ')}.</span>`;
    },
    banner: () => `
<pre>
<span class="response">
███████╗██╗  ██╗ █████╗ ███╗   ██╗███████╗██╗  ██╗
██╔════╝██║ ██╔╝██╔══██╗████╗  ██║██╔════╝██║  ██║
█████╗  █████╔╝ ███████║██╔██╗ ██║███████╗███████║
██╔══╝  ██╔═██╗ ██╔══██║██║╚██╗██║╚════██║██╔══██║
███████╗██║  ██╗██║  ██║██║ ╚████║███████║██║  ██║
╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝╚══════╝╚═╝  ╚═╝
</span>
</pre>
<span class="response">Ekansh Pratap Singh</span>
`,
    neofetch: () => {
        const uptime = Math.floor(performance.now() / 1000);
        const uptimeStr = `${Math.floor(uptime / 60)}m ${uptime % 60}s`;
        return `
<pre>
<span class="response">
        .--.
       |o_o |    <b>User:</b> Ekansh Pratap Singh
       |:_/ |    <b>Title:</b> Full-Stack Developer
      //   \\ \\   <b>OS:</b> Web Browser
     (|     | )  <b>Shell:</b> portfolio.js v1.0
    /'\\_   _/'\\  <b>Resolution:</b> ${window.innerWidth}x${window.innerHeight}
    \\___)=(___/   <b>Uptime:</b> ${uptimeStr}
                 <b>Contact:</b> <a href="mailto:ekanshprataps@gmail.com" class="link">ekanshprataps@gmail.com</a>
</span>
</pre>
`;
    },
    get eku() {
        return this.neofetch();
    },
    quote: async () => {
        try {
            const response = await fetch('https://api.quotable.io/random?tags=technology,famous-quotes');
            const data = await response.json();
            return `<span class="response">"${data.content}" - ${data.author}</span>`;
        } catch (error) {
            return `<span class="error">Sorry, couldn't fetch a quote right now.</span>`;
        }
    },
    game: () => {
        gameState.active = true;
        gameState.number = Math.floor(Math.random() * 100) + 1;
        gameState.attempts = 0;
        return `<span class="response">Guess the number between 1 and 100. Type 'exit' to quit.</span>`;
    },
    cowsay: (args) => {
        const message = args.join(' ') || 'Moo!';
        const cow = `
        <span class="response">
         < ${message} >
          \\   ^__^
           \\  (oo)\\_______
              (__)\\       )\\/\\
                  ||----w |
                  ||     ||
        </span>`;
        return `<pre>${cow}</pre>`;
    },
    history: () => {
        return `<span class="response">${commandHistory.join('<br>')}</span>`;
    },
    sudo: () => {
        return `<span class="error">User is not in the sudoers file. This incident will be reported.</span>`;
    }
};

function startPortfolio() {
    intro.classList.add('fade-out');
    intro.addEventListener('animationend', () => {
        intro.style.display = 'none';
        terminal.style.display = 'flex';
        terminal.classList.add('fade-in');

        const welcomeElement = document.createElement('div');
        output.appendChild(welcomeElement);
        typeEffect(welcomeElement, welcomeMessage, 0, () => {
            const helpElement = document.createElement('div');
            output.appendChild(helpElement);
            typeEffect(helpElement, commands.help, 0, null);
        });
        input.focus();
    }, { once: true });
}

// Matrix effect
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const katakana = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン';
const latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const nums = '0123456789';
const alphabet = katakana + latin + nums;

const fontSize = 16;
const columns = canvas.width / fontSize;
const rainDrops = [];

for (let x = 0; x < columns; x++) {
    rainDrops[x] = 1;
}

const drawMatrix = () => {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#0F0';
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < rainDrops.length; i++) {
        const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

        if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            rainDrops[i] = 0;
        }
        rainDrops[i]++;
    }
};

let matrixInterval = setInterval(drawMatrix, 30);

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

function typeEffect(element, text, i, callback) {
    if (i < text.length) {
        if (text.charAt(i) === '<') {
            const endIndex = text.indexOf('>', i);
            element.innerHTML += text.substring(i, endIndex + 1);
            typeEffect(element, text, endIndex + 1, callback);
        } else {
            element.innerHTML += text.charAt(i);
            setTimeout(() => typeEffect(element, text, i + 1, callback), 5);
        }
    } else if (callback) {
        callback();
    }
}

function displayOutput(text, isCommand = false) {
    const line = document.createElement('div');
    if (isCommand) {
        line.innerHTML = `<span class="prompt">></span> <span class="command">${text}</span>`;
    } else {
        line.innerHTML = text;
    }
    output.appendChild(line);
    terminal.scrollTop = terminal.scrollHeight;
}

function handleGameInput(input) {
    displayOutput(input, true);
    const guess = parseInt(input, 10);
    gameState.attempts++;
    let response;

    if (input === 'exit') {
        gameState.active = false;
        response = `<span class="response">Game exited.</span>`;
    } else if (isNaN(guess)) {
        response = `<span class="error">Please enter a valid number.</span>`;
    } else if (guess < gameState.number) {
        response = `<span class="response">Too low.</span>`;
    } else if (guess > gameState.number) {
        response = `<span class="response">Too high.</span>`;
    } else {
        response = `<span class="response">You got it! The number was ${gameState.number}. It took you ${gameState.attempts} attempts.</span>`;
        gameState.active = false;
    }
    displayOutput(response);
}

async function processCommand(fullCommand) {
    const [command, ...args] = fullCommand.split(' ');
    displayOutput(fullCommand, true);

    if (command in commands) {
        const responseGenerator = commands[command];
        // Await the response if it's a function (which could be async)
        const response = typeof responseGenerator === 'function' ? await responseGenerator(args) : responseGenerator;
        if (response) {
            const responseElement = document.createElement('div');
            output.appendChild(responseElement);
            typeEffect(responseElement, response, 0, () => {
                terminal.scrollTop = terminal.scrollHeight;
            });
        }
    } else {
        const response = `<span class="error">Command not found: ${command}. Type 'help' for a list of commands.</span>`;
        const responseElement = document.createElement('div');
        output.appendChild(responseElement);
        typeEffect(responseElement, response, 0, () => {
            terminal.scrollTop = terminal.scrollHeight;
        });
    }
}

input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        if (enterSound) {
            enterSound.currentTime = 0;
            enterSound.play().catch(err => {}); // Suppress play errors
        }
        const command = input.value.trim().toLowerCase();
        input.value = '';
        if (command) {
            if (gameState.active) {
                handleGameInput(command);
                terminal.scrollTop = terminal.scrollHeight;
                return;
            }

            if (command !== commandHistory[commandHistory.length - 1]) {
                commandHistory.push(command);
            }
            historyIndex = commandHistory.length;

            if (command === 'clear' || command === 'cls') {
                output.innerHTML = '';
                const welcomeElement = document.createElement('div');
                output.appendChild(welcomeElement);
                typeEffect(welcomeElement, welcomeMessage, 0, null);
            } else {
                processCommand(command);
            }
        }
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (historyIndex > 0) {
            historyIndex--;
            input.value = commandHistory[historyIndex];
        }
    } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyIndex < commandHistory.length - 1) {
            historyIndex++;
            input.value = commandHistory[historyIndex];
        } else {
            historyIndex = commandHistory.length;
            input.value = '';
        }
    } else if (e.key.length === 1 && !e.ctrlKey && !e.altKey && !e.metaKey) {
        if(typingSound) {
            typingSound.currentTime = 0;
            typingSound.play().catch(err => {}); // Suppress play errors
        }
    }
});

terminal.addEventListener('click', (e) => {
    if (e.target.classList.contains('command')) {
        const command = e.target.textContent;
        input.value = command;
        if (gameState.active) {
            handleGameInput(command);
        } else {
            processCommand(command);
        }
        input.value = '';
    }
    input.focus();
});

window.onload = () => {
    document.body.className = 'theme-green';
    setTimeout(startPortfolio, 3000); 
};
