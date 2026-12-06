// 앱에 넣을 웹 파일을 www/ 로 모은다. (GitHub Pages는 저장소 루트를 그대로 쓴다)
import { cpSync, mkdirSync, rmSync } from 'node:fs';
rmSync('www', { recursive: true, force: true });
mkdirSync('www');
for (const f of ['index.html', 'manifest.webmanifest']) cpSync(f, `www/${f}`);
for (const d of ['icons', 'fonts']) cpSync(d, `www/${d}`, { recursive: true });
console.log('www/ ready');
