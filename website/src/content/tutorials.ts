import screenshot from '../assets/placeholders/screenshot.svg';
import coverVscode from '../assets/placeholders/cover-vscode.svg';
import coverCodex from '../assets/placeholders/cover-codex.svg';
import type { Tutorial } from './types';

// Step-by-step setup tutorials, built from the same connected-node structure as
// the explainer and journal. Each step has a screenshot slot — replace the
// placeholder images in src/assets/placeholders (or add real ones under
// src/assets/tutorials/<slug>/) with actual screenshots before publishing.

const installVscode: Tutorial = {
  id: 'install-vscode',
  kicker: 'Setup tutorial',
  eyebrow: 'Setup tutorial · ~10 minutes',
  title: 'Install VS Code',
  summary:
    'VS Code is the free code editor we use in this course. This walks you through downloading it, installing it, ' +
    'and getting it ready for Python — with a screenshot for every step.',
  cover: { src: coverVscode, alt: 'Install VS Code tutorial cover.' },
  heroFigure: { src: screenshot, alt: 'Placeholder screenshot of the VS Code welcome screen.' },
  actions: [{ label: 'Official download page', href: 'https://code.visualstudio.com/', ariaLabel: 'Visual Studio Code download page' }],
  nodes: [
    {
      id: 'vsc-download',
      marker: 'Step 1',
      label: 'Download',
      title: 'Go to code.visualstudio.com and download.',
      summary:
        'Open code.visualstudio.com in your browser. The big blue download button auto-detects your operating system ' +
        '(Windows, macOS, or Linux). If it guesses wrong, use the small dropdown arrow to pick the right one.',
      figure: { src: screenshot, alt: 'Placeholder: the VS Code download page with the download button highlighted.' },
      scale: 'large',
      placement: 'left',
    },
    {
      id: 'vsc-install',
      marker: 'Step 2',
      label: 'Install',
      title: 'Run the installer.',
      summary:
        'Windows: open the downloaded .exe and accept the defaults — and tick “Add to PATH” and “Open with Code” when offered. ' +
        'macOS: open the .zip and drag “Visual Studio Code” into your Applications folder. Linux: open the .deb/.rpm with your package manager.',
      figure: { src: screenshot, alt: 'Placeholder: the installer with recommended options checked.' },
      scale: 'large',
      placement: 'right',
    },
    {
      id: 'vsc-open',
      marker: 'Step 3',
      label: 'First launch',
      title: 'Open VS Code for the first time.',
      summary:
        'Launch VS Code. You’ll see the Welcome tab. Take a moment to find the Explorer (files) and Extensions icons on the left-hand Activity Bar — you’ll use both constantly.',
      figure: { src: screenshot, alt: 'Placeholder: the VS Code welcome screen with the Activity Bar labeled.' },
      scale: 'medium',
      placement: 'left',
    },
    {
      id: 'vsc-python',
      marker: 'Step 4',
      label: 'Python extension',
      title: 'Install the Python extension.',
      summary:
        'Click the Extensions icon (the four-squares icon), search for “Python”, and install the one published by Microsoft. ' +
        'This gives you syntax help, running, and debugging for Python files.',
      figure: { src: screenshot, alt: 'Placeholder: the Extensions panel with Microsoft’s Python extension selected.' },
      scale: 'medium',
      placement: 'right',
    },
    {
      id: 'vsc-folder',
      marker: 'Step 5',
      label: 'Open a project',
      title: 'Open a folder and create your first file.',
      summary:
        'File → Open Folder, pick (or make) a folder for your project, then create a file called hello.py with one line: ' +
        'print("hello"). Run it with the ▶ button to confirm everything works.',
      figure: { src: screenshot, alt: 'Placeholder: a hello.py file open with its output in the terminal.' },
      scale: 'large',
      placement: 'wide',
    },
    {
      id: 'vsc-next',
      marker: 'Step 6',
      label: 'Next',
      title: 'You’re ready — now set up Codex.',
      summary:
        'With VS Code installed and running Python, the next setup step is connecting Codex so you can work with AI assistance. Continue to the Codex tutorial.',
      scale: 'medium',
      placement: 'left',
    },
  ],
};

const setupCodex: Tutorial = {
  id: 'codex-chatgpt-edu',
  kicker: 'Setup tutorial',
  eyebrow: 'Setup tutorial · ~10 minutes',
  title: 'Set up Codex with your IU ChatGPT Edu account',
  summary:
    'Codex is OpenAI’s AI coding assistant. In this course you use it through Indiana University’s ChatGPT Edu access — ' +
    'institutionally provided and free for you. This shows how to sign in and start using it responsibly.',
  cover: { src: coverCodex, alt: 'Set up Codex tutorial cover.' },
  heroFigure: { src: screenshot, alt: 'Placeholder screenshot of the ChatGPT sign-in page.' },
  actions: [{ label: 'IU AI tools (uits.iu.edu/ai)', href: 'https://uits.iu.edu/ai/', ariaLabel: 'Indiana University AI tools page' }],
  nodes: [
    {
      id: 'codex-what',
      marker: 'Step 1',
      label: 'What it is',
      title: 'Know what Codex is for.',
      summary:
        'Codex helps you write, explain, and fix code from plain-language instructions. In this course it’s a tool you direct and check — ' +
        'not an autopilot. You stay responsible for understanding and validating what it produces.',
      figure: { src: screenshot, alt: 'Placeholder: an overview of Codex in the ChatGPT interface.' },
      scale: 'medium',
      placement: 'left',
    },
    {
      id: 'codex-access',
      marker: 'Step 2',
      label: 'IU access',
      title: 'Sign in with your IU ChatGPT Edu account.',
      summary:
        'IU provides ChatGPT Edu to students — your data isn’t used to train models, and student access is free. ' +
        'Go to chatgpt.com and sign in with your IU account (single sign-on / your IU email). Start from uits.iu.edu/ai if you need the exact link or activation steps.',
      caption:
        'If your account doesn’t show Edu access yet, check uits.iu.edu/ai or ask the instructor — access details can change.',
      figure: { src: screenshot, alt: 'Placeholder: signing in to ChatGPT with an IU single sign-on account.' },
      scale: 'large',
      placement: 'right',
    },
    {
      id: 'codex-find',
      marker: 'Step 3',
      label: 'Find Codex',
      title: 'Open Codex inside ChatGPT.',
      summary:
        'Codex is included with ChatGPT plans, including Edu. Find it in the ChatGPT sidebar (look for “Codex”). ' +
        'Usage limits depend on the plan, and some features may be controlled by your institution’s settings.',
      figure: { src: screenshot, alt: 'Placeholder: the Codex entry in the ChatGPT sidebar.' },
      scale: 'medium',
      placement: 'left',
    },
    {
      id: 'codex-vscode',
      marker: 'Step 4',
      label: 'Connect to VS Code',
      title: 'Connect Codex in VS Code.',
      summary:
        'Install the Codex extension from the VS Code Extensions panel, then sign in with the same IU ChatGPT account. ' +
        'Now you can ask for help right next to your code instead of switching windows.',
      figure: { src: screenshot, alt: 'Placeholder: the Codex extension signing in inside VS Code.' },
      scale: 'large',
      placement: 'right',
    },
    {
      id: 'codex-first',
      marker: 'Step 5',
      label: 'First task',
      title: 'Run your first prompt.',
      summary:
        'Try something small and checkable — for example: “Load data.csv with pandas and print the column names and types.” ' +
        'Read what it writes, run it, and confirm the output makes sense before moving on.',
      figure: { src: screenshot, alt: 'Placeholder: a first Codex prompt and its generated code.' },
      scale: 'medium',
      placement: 'left',
    },
    {
      id: 'codex-document',
      marker: 'Step 6',
      label: 'Document it',
      title: 'Record how you used AI.',
      summary:
        'This course asks you to keep your AI use visible. In each journal entry, note what you asked, what you accepted or changed, ' +
        'and how you checked that it was correct. That record is part of your grade — it shows the trail of your reasoning.',
      caption: 'See the “How I used AI” section in the Project Journal for exactly what to write.',
      figure: { src: screenshot, alt: 'Placeholder: a journal entry documenting AI use.' },
      scale: 'large',
      placement: 'wide',
    },
  ],
};

export const tutorials: Tutorial[] = [installVscode, setupCodex];

export function getTutorial(id: string): Tutorial | undefined {
  return tutorials.find((tutorial) => tutorial.id === id);
}
