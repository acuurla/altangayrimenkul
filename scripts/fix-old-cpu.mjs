// Eski işlemciler (BMI2 komut seti olmayan, örn. Intel Ivy Bridge i5-3320M) için düzeltme.
//
// Sorun: Astro'nun yerel (Rust) derleyicisi BMI2 komutlarını kullanır. BMI2 olmayan
// işlemcide "Illegal instruction (core dumped)" ile çöker.
// Çözüm: Aynı derleyicinin WebAssembly sürümünü kurup yerel sürümü devre dışı bırakmak.
//
// Yeni bir işlemcide (BMI2 var) bu betik hiçbir şey yapmaz. Güvenle çalıştırılabilir:
//   npm run fix-cpu
import { readFileSync, existsSync, renameSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join } from 'node:path';

let cpuinfo = '';
try {
	cpuinfo = readFileSync('/proc/cpuinfo', 'utf8');
} catch {
	console.log('[fix-cpu] /proc/cpuinfo okunamadı (Linux değil), atlandı.');
	process.exit(0);
}

if (/\sbmi2(\s|$)/m.test(cpuinfo)) {
	console.log('[fix-cpu] İşlemci BMI2 destekliyor, düzeltme gerekmiyor.');
	process.exit(0);
}

const astrojs = join(process.cwd(), 'node_modules', '@astrojs');
const wasmDir = join(astrojs, 'compiler-binding-wasm32-wasi');
const nativeDir = join(astrojs, 'compiler-binding-linux-x64-gnu');

if (!existsSync(wasmDir)) {
	console.log('[fix-cpu] WASM derleyici kuruluyor (package.json değişmez)...');
	execSync('npm install --no-save --force @astrojs/compiler-binding-wasm32-wasi', { stdio: 'inherit' });
}

if (existsSync(nativeDir)) {
	const backup = `${nativeDir}.devre-disi-${Date.now()}`;
	renameSync(nativeDir, backup);
	console.log(`[fix-cpu] Yerel derleyici devre dışı bırakıldı -> ${backup}`);
}

console.log('[fix-cpu] Tamam. Astro artık WASM derleyiciyi kullanacak.');
