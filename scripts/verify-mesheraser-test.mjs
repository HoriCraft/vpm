import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const root = new URL('../site/mesheraser-test/', import.meta.url);
const version = '1.3.0-beta.2';
const packageName = 'com.horicraft.mesh-eraser';
const repositoryUrl = 'https://horicraft.github.io/vpm/mesheraser-test/index.json';
const downloadUrl = `https://github.com/HoriCraft/vpm/releases/download/mesheraser-v${version}/${packageName}-${version}.zip`;
const sha256 = '636fa7d62d4127cefac3dea2b24383e91870e896a94ab86607676b0c99871ff9';
const size = 832560;
const rcVersion = '2.0.0-rc.1';
const rcDownloadUrl = `https://github.com/HoriCraft/vpm/releases/download/mesheraser-v${rcVersion}/${packageName}-${rcVersion}.zip`;
const rcSha256 = 'b5654327be3074329a333ff57d3ea4c287959615765efc542f7877eb5db80c4e';
const rcSize = 773538;
const rc2Version = '2.0.0-rc.2';
const rc2DownloadUrl = `https://github.com/HoriCraft/vpm/releases/download/mesheraser-v${rc2Version}/${packageName}-${rc2Version}.zip`;
const rc2Sha256 = 'd6752314fe90f8fd759906f6f1e0c5ed9a5bcf98dd1666681b2b2b9875bd0ed4';
const rc2Size = 788657;
const rc3Version = '2.0.0-rc.3';
const rc3DownloadUrl = 'https://github.com/HoriCraft/vpm/releases/download/mesheraser-v2.0.0-rc.3/com.horicraft.mesh-eraser-2.0.0-rc.3.zip';
const rc3Sha256 = '7b3359c27bed9ac748d071a16d47a33189a6b8f906003edd3ec904285301b42e';
const rc3Size = 799523;
const rc4Version = '2.0.0-rc.4';
const rc4DownloadUrl = 'https://github.com/HoriCraft/vpm/releases/download/mesheraser-v2.0.0-rc.4/com.horicraft.mesh-eraser-2.0.0-rc.4.zip';
const rc4Sha256 = '4b20d990619114fcbf11d4c3de4d58143b8e80e1658087de6f6c149e15b17c77';
const rc4Size = 793924;
const rc5Version = '2.0.0-rc.5';
const rc5DownloadUrl = 'https://github.com/HoriCraft/vpm/releases/download/mesheraser-v2.0.0-rc.5/com.horicraft.mesh-eraser-2.0.0-rc.5.zip';
const rc5Sha256 = 'ed98917daf33dce6fa77bd5643f24b9cf912482e29293b13a94d208c46f3a9bd';
const rc5Size = 791684;
const rc6Version = '2.0.0-rc.6';
const rc6DownloadUrl = 'https://github.com/HoriCraft/vpm/releases/download/mesheraser-v2.0.0-rc.6/com.horicraft.mesh-eraser-2.0.0-rc.6.zip';
const rc6Sha256 = '2609209c5b8c08244967a02bf628b0e3db3ee76bec4f501407c98a481259a2b9';
const rc6Size = 794068;
const rc7Version = '2.0.0-rc.7';
const rc7DownloadUrl = 'https://github.com/HoriCraft/vpm/releases/download/mesheraser-v2.0.0-rc.7/com.horicraft.mesh-eraser-2.0.0-rc.7.zip';
const rc7Sha256 = 'c3bc5a5418650ccdeab4dd71ff6802e381e2b1c5303dea6506926e2742294c08';
const rc7Size = 795747;
const rc8Version = '2.0.0-rc.8';
const rc8DownloadUrl = 'https://github.com/HoriCraft/vpm/releases/download/mesheraser-v2.0.0-rc.8/com.horicraft.mesh-eraser-2.0.0-rc.8.zip';
const rc8Sha256 = 'e81aa6f7ec4ec5cb6b074eaebb90368fbbf40a8c273048ede050808bc0351767';
const rc8Size = 807154;
const rc9Version = '2.0.0-rc.9';
const rc9DownloadUrl = 'https://github.com/HoriCraft/vpm/releases/download/mesheraser-v2.0.0-rc.9/com.horicraft.mesh-eraser-2.0.0-rc.9.zip';
const rc9Sha256 = '6c675b7faf348c6addfa52c7dae6fc346e0667100257cb05856ad05b2cd87ffa';
const rc9Size = 806858;
const rc10Version = '2.0.0-rc.10';
const rc10DownloadUrl = 'https://github.com/HoriCraft/vpm/releases/download/mesheraser-v2.0.0-rc.10/com.horicraft.mesh-eraser-2.0.0-rc.10.zip';
const rc10Sha256 = '8fa4717a4889094e065cf5ebddb5c2b2221f913405164e6f440a3f9883383a78';
const rc10Size = 807009;
const rc11Version = '2.0.0-rc.11';
const rc11DownloadUrl = 'https://github.com/HoriCraft/vpm/releases/download/mesheraser-v2.0.0-rc.11/com.horicraft.mesh-eraser-2.0.0-rc.11.zip';
const rc11Sha256 = 'e285bfde604c830c88473323e7de0c49357afd552a5e5c963689fd470210ea27';
const rc11Size = 811469;
const rc12Version = '2.0.0-rc.12';
const rc12DownloadUrl = 'https://github.com/HoriCraft/vpm/releases/download/mesheraser-v2.0.0-rc.12/com.horicraft.mesh-eraser-2.0.0-rc.12.zip';
const rc12Sha256 = 'ab85e6038191469d6ebb8195304007bb74ed010e73ee5c5b5f10a52e0c1c91bd';
const rc12Size = 811722;
const rc13Version = '2.0.0-rc.13';
const rc13DownloadUrl = 'https://github.com/HoriCraft/vpm/releases/download/mesheraser-v2.0.0-rc.13/com.horicraft.mesh-eraser-2.0.0-rc.13.zip';
const rc13Sha256 = 'a333790ea2eaa8ae6e5f64b02af0a3c0062217bfb9db784e1643bffb72b207b9';
const rc13Size = 817816;
const rc14Version = '2.0.0-rc.14';
const rc14DownloadUrl = 'https://github.com/HoriCraft/vpm/releases/download/mesheraser-v2.0.0-rc.14/com.horicraft.mesh-eraser-2.0.0-rc.14.zip';
const rc14Sha256 = '063efa3f214e5264220801481d6955f84420bd5bdb71fa1d451022a9edea1b65';
const rc14Size = 825163;
const rc15Version = '2.0.0-rc.15';
const rc15DownloadUrl = 'https://github.com/HoriCraft/vpm/releases/download/mesheraser-v2.0.0-rc.15/com.horicraft.mesh-eraser-2.0.0-rc.15.zip';
const rc15Sha256 = 'c79cc86466517209d61dfec02af733268c55d70a73e31dfa167a9b069d236810';
const rc15Size = 814801;
const rc16Version = '2.0.0-rc.16';
const rc16DownloadUrl = 'https://github.com/HoriCraft/vpm/releases/download/mesheraser-v2.0.0-rc.16/com.horicraft.mesh-eraser-2.0.0-rc.16.zip';
const rc16Sha256 = 'c1f90d4e0971a4c191285e851ff0f0cc966156e769927da682306f09c5da5498';
const rc16Size = 827641;
const rc17Version = '2.0.0-rc.17';
const rc17DownloadUrl = 'https://github.com/HoriCraft/vpm/releases/download/mesheraser-v2.0.0-rc.17/com.horicraft.mesh-eraser-2.0.0-rc.17.zip';
const rc17Sha256 = '9b889e10cc7a4901099d2528b627167307f491991cd347ff2a5c81ae9871804d';
const rc17Size = 818020;
const rc18Version = '2.0.0-rc.18';
const rc18DownloadUrl = 'https://github.com/HoriCraft/vpm/releases/download/mesheraser-v2.0.0-rc.18/com.horicraft.mesh-eraser-2.0.0-rc.18.zip';
const rc18Sha256 = '7610aff506f199915bcbc7c358fb5bb5220301e5db02afa56f86abd52d2e0404';
const rc18Size = 820748;
assert.deepEqual((await readdir(root)).sort(), ['index.html', 'index.json']);
const page = await readFile(new URL('index.html', root), 'utf8');
const json = await readFile(new URL('index.json', root), 'utf8');
assert(!/-----BEGIN [A-Z ]*PRIVATE KEY-----|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{50,}|<textarea/i.test(page + json), 'Unexpected secret/key input');
const listing = JSON.parse(json);
assert.equal(listing.id, 'com.horicraft.mesh-eraser.vpm.test');
assert.equal(listing.url, repositoryUrl);
assert.equal(listing.name, 'HoriCraft MeshEraser Public Test');
assert.deepEqual(Object.keys(listing.packages), [packageName]);
assert.deepEqual(Object.keys(listing.packages[packageName].versions), ['1.1.0-beta.1', '1.1.0-beta.3', '1.1.0-beta.4', '1.1.0-beta.5', '1.1.0-beta.6', '1.2.0-smoothcut.1', '1.2.0-smoothcut.2', '1.2.0-smoothcut.3', '1.2.0-smoothcut.4', '1.2.0-smoothcut.5', '1.2.0-smoothcut.6', '1.2.0-smoothcut.7', '1.2.0-smoothcut.8', '1.2.0-smoothcut.9', '1.2.0-smoothcut.10', '1.2.0-smoothcut.12', '1.2.0-smoothcut.13', '1.2.0-smoothcut.14', '1.3.0-beta.1', version, rcVersion, rc2Version, rc3Version, rc4Version, rc5Version, rc6Version, rc7Version, rc8Version, rc9Version, rc10Version, rc11Version, rc12Version, rc13Version, rc14Version, rc15Version, rc16Version, rc17Version, rc18Version]);
assert.equal(listing.packages[packageName].versions['1.1.0-beta.6'].zipSHA256, '0b579195bb1d443785a1bfc83f8c70dbe79cbb6ba81c9f5ff230fa7b4290ac5f');
assert.equal(listing.packages[packageName].versions['1.1.0-beta.1'].zipSHA256, '2807214e6cddccb3afcacc9fbf07515fd342d23d2552dfcedd7e012aca9fcd31');
assert.equal(listing.packages[packageName].versions['1.1.0-beta.3'].zipSHA256, '7943c15f4e82c3f255ff625e6471fb11d65f34a87582471ef6174ac753aff61c');
assert.equal(listing.packages[packageName].versions['1.1.0-beta.4'].zipSHA256, '520f6bc977521995938de60ec2a394094096149fc41ba1aec629d93d46e5c64f');
assert.equal(listing.packages[packageName].versions['1.1.0-beta.5'].zipSHA256, '9f11000285656c7b75fe6f607fa1d2317ff2c21cd49e8dd38c5098c416b7e6b6');
assert.equal(listing.packages[packageName].versions['1.2.0-smoothcut.1'].zipSHA256, '290560afa64f943b0004112c4c809e4e1c946f325bd5b859113ef8c6f95878f1');
assert.equal(listing.packages[packageName].versions['1.2.0-smoothcut.2'].zipSHA256, '1600b7be5c7d930e7e8ce1976d9c84d3e7f75280870c911db71b129e4a6eaae7');
assert.equal(listing.packages[packageName].versions['1.2.0-smoothcut.3'].zipSHA256, 'a043b5ff556609aa8b65926093c1020fb98400f7cd7e1d2c0a2f5abb2735c9e4');
assert.equal(listing.packages[packageName].versions['1.2.0-smoothcut.4'].zipSHA256, '53aca1933bcf2ab9023e3d75b721fb231b4e4fb5d7730d4aba1ba7b6566011f2');
assert.equal(listing.packages[packageName].versions['1.2.0-smoothcut.5'].zipSHA256, 'f077937454f5dab7b0ab8d6aa2fa9c5718b838b7e1f6539ddd7c7c2eff45a77d');
assert.equal(listing.packages[packageName].versions['1.2.0-smoothcut.6'].zipSHA256, 'c14b4248ddf28b233f81050f0af46f97d5c48c94477af68fd8bf42c0abf368e4');
assert.equal(listing.packages[packageName].versions['1.2.0-smoothcut.7'].zipSHA256, 'a4d9a87b953f8c08ddff7d631266aa92e02386cf905884c9a96c89084b24d2f7');
assert.equal(listing.packages[packageName].versions['1.2.0-smoothcut.8'].zipSHA256, '1d6b5bba14677ac49b79c6e4d59e115aa98cb2dfd64855850784bebff9cbe650');
assert.equal(listing.packages[packageName].versions['1.2.0-smoothcut.9'].zipSHA256, '048ff1fc781939e47ae004a0fcfad6e4edc3f9485105645a34cc43e005242088');
assert.equal(listing.packages[packageName].versions['1.2.0-smoothcut.10'].zipSHA256, '8ef03802cae0a3d739fd210f0fde9f3d00a69ef29bcb091ac7fcb8caab6fbf0d');
assert.equal(listing.packages[packageName].versions['1.2.0-smoothcut.12'].zipSHA256, '2ca5999dec3b8b6b316c62f0b01721976268027438af55a27ee6ca64d62a620d');
assert.equal(listing.packages[packageName].versions['1.2.0-smoothcut.13'].zipSHA256, 'ccd014d95926dd2019fe6ac639c48bcb1baac2a320600eb003b367b0d8a2be79');
assert.equal(listing.packages[packageName].versions['1.2.0-smoothcut.14'].zipSHA256, '4264033d50ec715fbfc14f7a4a5f52d78914255a7f9f13d0162506541a61c048');
assert.equal(listing.packages[packageName].versions['1.3.0-beta.1'].zipSHA256, '29b6e5039172355ad821f81cfa208663f3d4114803622507474b3145c4612366');
const entry = listing.packages[packageName].versions[version];
assert.equal(entry.name, packageName);
assert.equal(entry.displayName, 'MeshEraser');
assert.equal(entry.version, version);
assert.equal(entry.unity, '2022.3');
assert.deepEqual(entry.vpmDependencies, { 'nadena.dev.ndmf': '>=1.4.0 <2.0.0' });
assert.equal(entry.url, downloadUrl);
assert.equal(entry.zipSHA256, sha256);
assert.equal(entry.repo, repositoryUrl);
const stable = JSON.parse(await readFile(new URL('../mesheraser/index.json', root), 'utf8'));
assert.deepEqual(entry.legacyFiles, stable.packages[packageName].versions['1.1.1'].legacyFiles);
assert.equal(Object.keys(entry.legacyFiles).length, 44);
for (const key of ['legacyFolders', 'legacyPackages']) assert(!(key in entry), 'Unexpected migration scope');
const rcEntry = listing.packages[packageName].versions[rcVersion];
assert.equal(rcEntry.name, packageName);
assert.equal(rcEntry.displayName, 'HoriCraft MeshEraser');
assert.equal(rcEntry.version, rcVersion);
assert.equal(rcEntry.unity, '2022.3');
assert.deepEqual(rcEntry.vpmDependencies, entry.vpmDependencies);
assert.equal(rcEntry.url, rcDownloadUrl);
assert.equal(rcEntry.zipSHA256, rcSha256);
assert.equal(rcEntry.repo, repositoryUrl);
assert.deepEqual(rcEntry.legacyFiles, entry.legacyFiles);
for (const key of ['legacyFolders', 'legacyPackages']) assert(!(key in rcEntry), 'Unexpected RC migration scope');
const rc2Entry = listing.packages[packageName].versions[rc2Version];
assert.deepEqual(rc2Entry, {
  ...rcEntry,
  version: rc2Version,
  url: rc2DownloadUrl,
  zipSHA256: rc2Sha256,
});
const rc3Entry = listing.packages[packageName].versions[rc3Version];
assert.deepEqual(rc3Entry, {
  ...rc2Entry,
  version: rc3Version,
  url: rc3DownloadUrl,
  zipSHA256: rc3Sha256,
});
const rc4Entry = listing.packages[packageName].versions[rc4Version];
assert.deepEqual(rc4Entry, {
  ...rc3Entry,
  version: rc4Version,
  url: rc4DownloadUrl,
  zipSHA256: rc4Sha256,
});
const rc5Entry = listing.packages[packageName].versions[rc5Version];
assert.deepEqual(rc5Entry, {
  ...rc4Entry,
  version: rc5Version,
  url: rc5DownloadUrl,
  zipSHA256: rc5Sha256,
});
const rc6Entry = listing.packages[packageName].versions[rc6Version];
assert.deepEqual(rc6Entry, {
  ...rc5Entry,
  version: rc6Version,
  url: rc6DownloadUrl,
  zipSHA256: rc6Sha256,
});
const rc7Entry = listing.packages[packageName].versions[rc7Version];
assert.deepEqual(rc7Entry, {
  ...rc6Entry,
  version: rc7Version,
  url: rc7DownloadUrl,
  zipSHA256: rc7Sha256,
});
const rc8Entry = listing.packages[packageName].versions[rc8Version];
assert.deepEqual(rc8Entry, {
  ...rc6Entry,
  version: rc8Version,
  url: rc8DownloadUrl,
  zipSHA256: rc8Sha256,
});
const rc9Entry = listing.packages[packageName].versions[rc9Version];
assert.deepEqual(rc9Entry, {
  ...rc6Entry,
  version: rc9Version,
  url: rc9DownloadUrl,
  zipSHA256: rc9Sha256,
});
const rc10Entry = listing.packages[packageName].versions[rc10Version];
assert.deepEqual(rc10Entry, {
  ...rc6Entry,
  version: rc10Version,
  url: rc10DownloadUrl,
  zipSHA256: rc10Sha256,
});
const rc11Entry = listing.packages[packageName].versions[rc11Version];
assert.deepEqual(rc11Entry, {
  ...rc6Entry,
  version: rc11Version,
  url: rc11DownloadUrl,
  zipSHA256: rc11Sha256,
});
const rc12Entry = listing.packages[packageName].versions[rc12Version];
assert.deepEqual(rc12Entry, {
  ...rc6Entry,
  version: rc12Version,
  url: rc12DownloadUrl,
  zipSHA256: rc12Sha256,
});
const rc13Entry = listing.packages[packageName].versions[rc13Version];
assert.deepEqual(rc13Entry, {
  ...rc6Entry,
  version: rc13Version,
  url: rc13DownloadUrl,
  zipSHA256: rc13Sha256,
});
const rc14Entry = listing.packages[packageName].versions[rc14Version];
assert.deepEqual(rc14Entry, {
  ...rc6Entry,
  version: rc14Version,
  url: rc14DownloadUrl,
  zipSHA256: rc14Sha256,
});
const rc15Entry = listing.packages[packageName].versions[rc15Version];
assert.deepEqual(rc15Entry, {
  ...rc6Entry,
  version: rc15Version,
  url: rc15DownloadUrl,
  zipSHA256: rc15Sha256,
});
const rc16Entry = listing.packages[packageName].versions[rc16Version];
assert.deepEqual(rc16Entry, {
  ...rc6Entry,
  version: rc16Version,
  url: rc16DownloadUrl,
  zipSHA256: rc16Sha256,
});
const rc17Entry = listing.packages[packageName].versions[rc17Version];
assert.deepEqual(rc17Entry, {
  ...rc6Entry,
  version: rc17Version,
  url: rc17DownloadUrl,
  zipSHA256: rc17Sha256,
});
const rc18Entry = listing.packages[packageName].versions[rc18Version];
assert.deepEqual(rc18Entry, {
  ...rc6Entry,
  version: rc18Version,
  url: rc18DownloadUrl,
  zipSHA256: rc18Sha256,
});
assert(page.includes(`vcc://vpm/addRepo?url=${encodeURIComponent(repositoryUrl)}`));
assert(page.includes('Show Pre-Release Packages'));
assert(!/smoothcut/i.test(page));
assert(page.includes('<meta name="robots" content="noindex">'));
const sections = page.match(/<section .*?<\/section>/gs);
assert.equal(sections.length, 4);
for (const section of sections) {
  assert(section.includes(rc18Version) && section.includes('lilToon') && section.includes('Ctrl+S'));
  assert.equal(section.match(/<li>/g).length, 3);
}
for (const language of ['ja', 'en', 'ko', 'zh-CN']) assert(page.includes(`data-language="${language}"`));
const image = page.match(/src="data:image\/png;base64,([A-Za-z0-9+/=]+)"/);
assert(image, 'Original logo must be embedded');
assert.equal(Buffer.from(image[1], 'base64').length, 42371);
const args = process.argv.slice(2);
assert(args.length === 0 || (args.length === 1 && args[0] === '--remote') || (args.length === 2 && ['--package', '--rc-package', '--rc2-package', '--rc3-package', '--rc4-package', '--rc5-package', '--rc6-package', '--rc7-package', '--rc8-package', '--rc9-package', '--rc10-package', '--rc11-package', '--rc12-package', '--rc13-package', '--rc14-package', '--rc15-package', '--rc16-package', '--rc17-package', '--rc18-package'].includes(args[0])), 'Usage: node scripts/verify-mesheraser-test.mjs [--remote | --package ZIP | --rc-package ZIP | --rc2-package ZIP | --rc3-package ZIP | --rc4-package ZIP | --rc5-package ZIP | --rc6-package ZIP | --rc7-package ZIP | --rc8-package ZIP | --rc9-package ZIP | --rc10-package ZIP | --rc11-package ZIP | --rc12-package ZIP | --rc13-package ZIP | --rc14-package ZIP | --rc15-package ZIP | --rc16-package ZIP | --rc17-package ZIP | --rc18-package ZIP]');
let bytes;
if (['--package', '--rc-package', '--rc2-package', '--rc3-package', '--rc4-package', '--rc5-package', '--rc6-package', '--rc7-package', '--rc8-package', '--rc9-package', '--rc10-package', '--rc11-package', '--rc12-package', '--rc13-package', '--rc14-package', '--rc15-package', '--rc16-package', '--rc17-package', '--rc18-package'].includes(args[0])) bytes = await readFile(args[1]);
if (args[0] === '--remote') {
  const response = await fetch(downloadUrl, { signal: AbortSignal.timeout(60000) });
  assert(response.ok && response.body, `Release download: ${response.status}`);
  const chunks = []; let total = 0;
  for await (const chunk of response.body) {
    total += chunk.length;
    assert(total <= size, 'Download exceeds expected size');
    chunks.push(chunk);
  }
  bytes = Buffer.concat(chunks);
}
if (bytes) {
  const packageChecks = {
    '--rc-package': [rcSize, rcSha256],
    '--rc2-package': [rc2Size, rc2Sha256],
    '--rc3-package': [rc3Size, rc3Sha256],
    '--rc4-package': [rc4Size, rc4Sha256],
    '--rc5-package': [rc5Size, rc5Sha256],
    '--rc6-package': [rc6Size, rc6Sha256],
    '--rc7-package': [rc7Size, rc7Sha256],
    '--rc8-package': [rc8Size, rc8Sha256],
    '--rc9-package': [rc9Size, rc9Sha256],
    '--rc10-package': [rc10Size, rc10Sha256],
    '--rc11-package': [rc11Size, rc11Sha256],
    '--rc12-package': [rc12Size, rc12Sha256],
    '--rc13-package': [rc13Size, rc13Sha256],
    '--rc14-package': [rc14Size, rc14Sha256],
    '--rc15-package': [rc15Size, rc15Sha256],
    '--rc16-package': [rc16Size, rc16Sha256],
    '--rc17-package': [rc17Size, rc17Sha256],
    '--rc18-package': [rc18Size, rc18Sha256],
  };
  const [expectedSize, expectedSha256] = packageChecks[args[0]] ?? [size, sha256];
  assert.equal(bytes.length, expectedSize);
  assert.equal(createHash('sha256').update(bytes).digest('hex'), expectedSha256);
}
console.log('PASS: MeshEraser test listing, isolated URLs, languages and public files' + (bytes ? ', package size/SHA256' : '; download not checked'));
