import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const root=path.resolve('site/mesheraser');
const listing=JSON.parse(fs.readFileSync(path.join(root,'index.json'),'utf8'));
assert.equal(listing.id,'com.horicraft.mesh-eraser.vpm');
assert.equal(listing.url,'https://horicraft.github.io/vpm/mesheraser/index.json');
const versions=listing.packages['com.horicraft.mesh-eraser'].versions;
assert.deepEqual(Object.keys(versions),['1.2.0','1.1.1','1.1.0']);
assert.equal(versions['1.1.0'].url,'https://github.com/HoriCraft/vpm/releases/download/mesheraser-v1.1.0/com.horicraft.mesh-eraser-1.1.0.zip');
assert.equal(versions['1.1.0'].zipSHA256,'d15ff2db1600c4d9f01bac34d2948c26462f990fb7e5f5ec23639dea1171b7a2');
const p=versions['1.1.1'];
assert.equal(p.version,'1.1.1');assert.equal(p.displayName,'MeshEraser');
assert.equal(p.zipSHA256,'98ba8b8f20e2d9b5f8903b3217a02739d3baaaa078bbe423d8efe87f27166c73');
assert.equal(p.url,'https://github.com/HoriCraft/vpm/releases/download/mesheraser-v1.1.1/com.horicraft.mesh-eraser-1.1.1.zip');
assert.equal(Object.keys(p.legacyFiles).length,44);
assert(!p.legacyFolders);
const current=versions['1.2.0'];
assert.equal(current.version,'1.2.0');
assert.equal(current.displayName,'MeshEraser');
assert.equal(current.url,'https://github.com/HoriCraft/vpm/releases/download/mesheraser-v1.2.0/com.horicraft.mesh-eraser-1.2.0.zip');
assert.equal(current.zipSHA256,'4bd2eb6b4fa8ef0e43776585ffefe2bae1cc901d0067f9ca5414e87ea01e5284');
assert.deepEqual(current.legacyFiles,p.legacyFiles);
assert(!current.legacyFolders);
for(const filename of ['index.html','terms.html','利用規約.txt']){
 const text=fs.readFileSync(path.join(root,filename),'utf8');
 assert(!/(?<![A-Za-z0-9_-])ME-[A-Za-z0-9_-]{43}(?![A-Za-z0-9_-])/.test(text));
 assert(!text.includes('{{MESHERASER_UNLOCK_KEY}}'));
 assert(!/<textarea[^>]*id=["']key["']/i.test(text));
 assert(!text.includes('mesheraser-test/index.json'));
 assert(!text.includes('施行日：未定'));
 assert(!text.includes('安全な移行手順と復元方法を準備中'));
}
const guide=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert(guide.includes('MeshEraser v1.2.0'));
assert(guide.includes('BOOTHで最新版をダウンロードできない方へ'));
for(const lang of ['ja','en','ko','zh-CN']){
 assert(guide.includes('guide-previous-'+lang));
 assert(guide.includes('terms.html#lang-'+lang));
}
console.log('PASS: MeshEraser formal listing and keyless guide structure');
