# ABA-TECH portfolio

## Run in Termux
    pkg update && pkg install nodejs-lts git unzip
    termux-setup-storage
    cd ~ && unzip ~/storage/downloads/aba-tech-portfolio.zip
    cd aba-tech-portfolio
    npm install
    npm run dev

Open http://localhost:3000. Keep the project in Termux home, not in shared storage.
The first run needs internet (compiler fallback and fonts).

## Structure
- src/app: pages and global styles
- src/components/ui: Button, Card, SectionHeading
- src/data: your text, projects and skills
- src/lib/images.ts: portrait and logo paths
