import screenshot from '../assets/placeholders/screenshot.svg';
import coverVscode from '../assets/placeholders/cover-vscode.svg';
import coverCodex from '../assets/placeholders/cover-codex.svg';
import heroSetup from '../assets/tutorials/install-vscode/hero-setup.svg';
import type { Tutorial } from './types';

// Step-by-step setup tutorials, built from the same connected-node structure as
// the explainer and journal. They are written for students who have NEVER set up
// a coding environment before, so every step is small, concrete, and assumes no
// prior tooling knowledge.
//
// IMAGES: every step uses a placeholder screenshot (screenshot.svg), and the
// install-vscode hero uses a drawn illustration of the finished setup
// (assets/tutorials/install-vscode/hero-setup.svg). Each step's alt text
// doubles as a "capture this" spec. Replace the placeholder with a real
// screenshot of exactly what the alt describes (store them under
// src/assets/tutorials/<id>/ and import them here), and keep the alt accurate.
// Screenshots to capture, in order:
//   install-vscode: download page / installer options / first launch (UI tour) /
//                   python.org download / Python extension / interpreter picker /
//                   hello.py running in the terminal
//   codex-chatgpt-edu: confirm IU Edu access / Extensions search "openai.chatgpt" /
//                      "Sign in with ChatGPT" prompt / IU single sign-on /
//                      Codex panel in the sidebar / a Chat-mode prompt and result /
//                      a journal entry noting the Codex use

const installVscode: Tutorial = {
  id: 'install-vscode',
  kicker: 'Setup tutorial',
  eyebrow: 'Setup tutorial · about 15 minutes',
  title: 'Install VS Code and run your first Python file',
  summary:
    'VS Code is the free code editor we use all semester, and Python is the language. This guide takes you from nothing ' +
    'installed to a Python file you wrote and ran yourself. No prior setup experience is assumed. Go slowly, and check ' +
    'that what is on your screen matches what each step describes.',
  cover: { src: coverVscode, alt: 'Install VS Code tutorial cover.' },
  heroFigure: {
    src: heroSetup,
    alt: 'Illustration of the finished setup. VS Code is open with hello.py in the editor and the word hello printed in the integrated terminal below it.',
  },
  actions: [
    { label: 'VS Code download (code.visualstudio.com)', href: 'https://code.visualstudio.com/', ariaLabel: 'Visual Studio Code official download page' },
    { label: 'Python download (python.org)', href: 'https://www.python.org/downloads/', ariaLabel: 'Python official downloads page' },
  ],
  nodes: [
    {
      id: 'vsc-download',
      marker: 'Step 1',
      label: 'Download VS Code',
      title: 'Go to code.visualstudio.com and download.',
      summary:
        'Open code.visualstudio.com in any web browser. The large blue download button detects your operating system ' +
        'automatically, whether that is Windows, macOS, or Linux. If it guesses wrong, for example you are on a Mac but it ' +
        'offers a .exe file, click the small arrow next to the button and pick the right one. Save the file somewhere you can ' +
        'find it, like Downloads.',
      figure: { src: screenshot, alt: 'Placeholder for the code.visualstudio.com home page with the blue download button highlighted.' },
      scale: 'large',
      placement: 'left',
    },
    {
      id: 'vsc-install',
      marker: 'Step 2',
      label: 'Install VS Code',
      title: 'Run the installer for your system.',
      summary:
        'On Windows, double-click the downloaded .exe file, accept the agreement, and on the "Select Additional Tasks" screen ' +
        'tick "Add to PATH" and both "Open with Code" boxes. These make later steps easier. On macOS, open the downloaded ' +
        '.zip and drag the "Visual Studio Code" app into your Applications folder. On Linux, open the .deb or .rpm with your ' +
        'software installer, or follow the instructions for your distribution on the download page.',
      caption: 'If macOS warns that the app came from the internet the first time you open it, choose Open. It is the official build.',
      figure: { src: screenshot, alt: 'Placeholder for the Windows installer on the "Select Additional Tasks" screen with "Add to PATH" and "Open with Code" checked.' },
      scale: 'large',
      placement: 'right',
    },
    {
      id: 'vsc-tour',
      marker: 'Step 3',
      label: 'First launch',
      title: 'Open VS Code and find three things.',
      summary:
        'Launch VS Code and you will see a Welcome tab. On the far-left strip, called the Activity Bar, find the Explorer icon ' +
        '(stacked pages, where your files live) and the Extensions icon (four squares, where we add tools in the next steps). ' +
        'Also note the Terminal menu at the top, which is where code output appears. You will use all three constantly, so it ' +
        'is worth pausing to locate them.',
      figure: { src: screenshot, alt: 'Placeholder for the VS Code welcome screen with the Explorer and Extensions icons on the Activity Bar labeled.' },
      scale: 'medium',
      placement: 'left',
    },
    {
      id: 'vsc-python',
      marker: 'Step 4',
      label: 'Install Python',
      title: 'Install Python itself (the language).',
      summary:
        'VS Code edits code and Python runs it. They are separate installs. Go to python.org/downloads and install the latest ' +
        'version. On Windows, the single most important step is to tick "Add python.exe to PATH" on the first installer screen ' +
        'before clicking Install. On macOS, run the downloaded installer and accept the defaults.',
      caption: 'If you plan to do more data science later, Anaconda and Miniconda are popular alternatives that bundle Python with pandas and NumPy. Either is fine for this course.',
      figure: { src: screenshot, alt: 'Placeholder for the Windows Python installer with the "Add python.exe to PATH" checkbox ticked.' },
      scale: 'large',
      placement: 'right',
    },
    {
      id: 'vsc-extension',
      marker: 'Step 5',
      label: 'Python extension',
      title: 'Add the Python extension to VS Code.',
      summary:
        'Back in VS Code, click the Extensions icon, type "Python" in the search box, and install the extension published by ' +
        'Microsoft. It has tens of millions of installs and a verified-publisher badge. This gives you syntax highlighting, the ' +
        'Run button, and debugging for Python files.',
      figure: { src: screenshot, alt: 'Placeholder for the Extensions panel with the Microsoft Python extension selected and the Install button visible.' },
      scale: 'medium',
      placement: 'left',
    },
    {
      id: 'vsc-run',
      marker: 'Step 6',
      label: 'Run a file',
      title: 'Make a folder, write hello.py, and run it.',
      summary:
        'Open the File menu, choose Open Folder, and pick or create a folder for your work. In the Explorer, click the New ' +
        'File icon and name the file hello.py. Type the single line print("hello"). If VS Code asks you to select an ' +
        'interpreter, choose the Python you installed in Step 4. Then press the Run button, the triangle in the top right. ' +
        'When the word hello appears in the terminal at the bottom, VS Code and Python are working together.',
      caption: 'If no interpreter is listed, close and reopen VS Code so it picks up the Python you just installed, then try again.',
      figure: { src: screenshot, alt: 'Placeholder for hello.py open in VS Code with "hello" printed in the integrated terminal below it.' },
      scale: 'large',
      placement: 'wide',
    },
    {
      id: 'vsc-next',
      marker: 'Step 7',
      label: 'Next',
      title: 'You are set up. Now add Codex.',
      summary:
        'You now have a working code editor that can run Python. The next setup step connects Codex, the AI coding assistant ' +
        'we use through IU’s ChatGPT Edu access, right inside VS Code. Continue to the Codex tutorial.',
      scale: 'medium',
      placement: 'left',
    },
  ],
};

const setupCodex: Tutorial = {
  id: 'codex-chatgpt-edu',
  kicker: 'Setup tutorial',
  eyebrow: 'Setup tutorial · about 10 minutes',
  title: 'Set up the Codex extension in VS Code (IU ChatGPT Edu)',
  summary:
    'Codex is OpenAI’s AI coding assistant, and it runs as an extension inside VS Code. In this course you use it through ' +
    'Indiana University’s ChatGPT Edu access. This guide installs the extension, signs you in with your IU account, and ' +
    'shows how to make your use of it easy to document.',
  cover: { src: coverCodex, alt: 'Set up the Codex VS Code extension tutorial cover.' },
  heroFigure: {
    src: screenshot,
    alt: 'Placeholder for VS Code with the Codex chat panel open in the sidebar next to a Python file.',
  },
  actions: [
    { label: 'IU AI tools (uits.iu.edu/ai)', href: 'https://uits.iu.edu/ai/', ariaLabel: 'Indiana University AI tools page' },
    { label: 'Codex in VS Code (OpenAI docs)', href: 'https://developers.openai.com/codex/ide', ariaLabel: 'OpenAI Codex VS Code extension documentation' },
  ],
  nodes: [
    {
      id: 'codex-what',
      marker: 'Step 1',
      label: 'What it is',
      title: 'Know what Codex is and what your job is.',
      summary:
        'Codex writes, explains, and fixes code from plain-language instructions, inside VS Code. You decide what to ask, ' +
        'you read what it produces, and you stay responsible for understanding and checking it. Learning to use it reliably ' +
        'is the goal of this course, so it is worth building that habit from your first prompt.',
      figure: { src: screenshot, alt: 'Placeholder for an overview of the Codex chat panel docked beside the editor in VS Code.' },
      scale: 'medium',
      placement: 'left',
    },
    {
      id: 'codex-access',
      marker: 'Step 2',
      label: 'IU access',
      title: 'Confirm your IU ChatGPT Edu access first.',
      summary:
        'Before touching VS Code, make sure your IU ChatGPT account works. Go to chatgpt.com and sign in with your IU single ' +
        'sign-on. Use your IU email, choose "Log in," and pick the SSO or organization option rather than a personal Google ' +
        'login. If the sign-in works and a chat opens, your access is active and you are ready for the next step.',
      caption: 'If your account does not show Edu access yet, check uits.iu.edu/ai or ask the instructor. IU access details can change.',
      figure: { src: screenshot, alt: 'Placeholder for signing in to chatgpt.com with an Indiana University single sign-on account.' },
      scale: 'large',
      placement: 'right',
    },
    {
      id: 'codex-install',
      marker: 'Step 3',
      label: 'Install the extension',
      title: 'Install the Codex extension in VS Code.',
      summary:
        'In VS Code, click the Extensions icon and search for "openai.chatgpt". Look for the Codex extension published by ' +
        'OpenAI and click Install. Check the publisher name and the verified badge so you get the official one. If the Codex ' +
        'panel does not appear right away, fully quit and reopen VS Code.',
      figure: { src: screenshot, alt: 'Placeholder for the Extensions panel search showing the official Codex extension by OpenAI with the Install button.' },
      scale: 'large',
      placement: 'left',
    },
    {
      id: 'codex-signin',
      marker: 'Step 4',
      label: 'Sign in',
      title: 'Sign in with ChatGPT, using your IU account.',
      summary:
        'When the extension opens, it offers a choice between "Sign in with ChatGPT" and "Use API Key." Choose "Sign in with ' +
        'ChatGPT." That path uses your IU Edu access, so there is no API key to paste in. A browser window opens. Sign ' +
        'in with the same IU single sign-on from Step 2, then return to VS Code. Do not choose "Use API Key," which is a ' +
        'separate setup path this course does not use.',
      figure: { src: screenshot, alt: 'Placeholder for the Codex extension welcome view with the "Sign in with ChatGPT" button highlighted.' },
      scale: 'large',
      placement: 'right',
    },
    {
      id: 'codex-find',
      marker: 'Step 5',
      label: 'Find the panel',
      title: 'Open the Codex panel in the sidebar.',
      summary:
        'Once you are signed in, the Codex icon lives in the Activity Bar, and its chat panel opens in the right sidebar by ' +
        'default. Click the icon to open or hide it. If you would rather have it on the left next to the Explorer, drag the ' +
        'icon over. This panel is where you talk to Codex while your code stays visible beside it.',
      figure: { src: screenshot, alt: 'Placeholder for VS Code with the Codex chat panel open in the right sidebar and the Codex icon highlighted in the Activity Bar.' },
      scale: 'medium',
      placement: 'left',
    },
    {
      id: 'codex-first',
      marker: 'Step 6',
      label: 'First prompt',
      title: 'Start in Chat mode with something small you can check.',
      summary:
        'Codex has modes, which you can switch near the message box. Start in Chat mode, where it suggests changes you apply ' +
        'yourself, before trying Agent mode, where it edits files for you. Open your project and ask for something small and ' +
        'verifiable, such as loading a CSV with pandas and printing the column names and types. Read the code it writes, run ' +
        'it, and confirm the output makes sense before you build on it.',
      figure: { src: screenshot, alt: 'Placeholder for a first Codex prompt in Chat mode and the short pandas snippet it generated, with the mode selector visible.' },
      scale: 'large',
      placement: 'right',
    },
    {
      id: 'codex-document',
      marker: 'Step 7',
      label: 'Document it',
      title: 'Record how you used Codex in your journal.',
      summary:
        'This course asks you to keep your Codex use visible. In each journal entry, note what you asked, what you accepted ' +
        'or changed, and how you checked that the result was correct. That record is part of your grade because it shows the ' +
        'reasoning behind your work.',
      caption: 'See the "How I used Codex" section in the Project Journal for exactly what to write.',
      figure: { src: screenshot, alt: 'Placeholder for a journal entry with a "How I used Codex" note describing a prompt, what was changed, and how it was verified.' },
      scale: 'large',
      placement: 'wide',
    },
  ],
};

export const tutorials: Tutorial[] = [installVscode, setupCodex];

export function getTutorial(id: string): Tutorial | undefined {
  return tutorials.find((tutorial) => tutorial.id === id);
}
