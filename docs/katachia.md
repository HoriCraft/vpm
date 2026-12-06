# HoriCraft Katachia beta listing

Katachia uses a separate beta listing so the existing TexSlim repository and its package discovery remain unchanged.

- Guide: https://horicraft.github.io/vpm/katachia/
- VPM: https://horicraft.github.io/vpm/katachia/index.json
- Public assets: `site/katachia/` (six files only)
- Package assets: GitHub prereleases in this repository, tagged `katachia-v<VERSION>`

The guide includes installation, trial tasks, optional hints and feedback instructions. Anyone can add the common VPM URL; Katachia requires a valid product key to use the tool. Product tester keys are delivered separately by the owner; never put actual keys, private invitation messages, signing material or development history in this repository.

The guide can read a key from the URL fragment supplied in a private message. It removes that fragment immediately and stores the key only in memory until the page is closed or reloaded. Fragments are not part of HTTP requests, but the complete link remains sensitive: anyone receiving it can copy that key. This does not provide identity verification or remote revocation. Unity validates the product key signature and expiry.

## Publishing a version

1. Prepare the immutable ZIP, version metadata and guide on a feature branch. Keep earlier package versions in the listing.
2. Run `node scripts/verify-katachia.mjs --package /path/to/ZIP` to verify the staged public files and the exact package size and SHA256.
3. After the owner's approval, publish the prerelease ZIP under the URL in `site/katachia/release.mjs`. Never overwrite an existing version's asset.
4. Run `node scripts/verify-katachia.mjs --remote` to verify the actual public download before publishing the listing.
5. Merge the reviewed page/listing change into main. The existing Pages workflow includes the static `katachia/` directory. Check the deployed guide, the beta listing and the unchanged TexSlim listing.
6. Confirm the installation and key-copy path in VCC/ALCOM and Unity before sending invitations.

The daily Pages build runs static validation only. It does not make the existing TexSlim listing depend on a successful separate Katachia download on every run. The release download check above is required when publishing or changing a package.

The first candidate is `0.2.0-beta.7`, 6,205,884 bytes, SHA256 `2f069c45b1fd70e7e76a1c7f61d80ac2f676570b4ad937859a639517536a629e`. Its guide changes do not rebuild the Unity package.

## 2026-09-16 beta.9

- The owner explicitly approved publishing beta.9 with the current known UI issues.
- Package source: `947c7732c56d34c123330c9b88dc1df4e218b770`; immutable package: 12,744,980 bytes, SHA256 `22274eb47b31e96d3ccc8de66204a844071c1b1c95128b77e9e810bdc94bac88`.
- Owner verified the same candidate update in Test Project, edition and earlier face/photo retention, and basic PNG/preview operations on Sio. GIF, arbitrary clips and a fresh install remain under review. Automated package checks are not Unity visual verification.
- Known issues are listed on the guide: capture settings scroll resets, angle drag ordering, automatic full-body framing on mesh changes, and avatar-dependent built-in appearance quality.
- The beta.7 listing entry, asset and repository identity remain unchanged. No signing-key rotation or free-edition policy change is included.

## 2026-09-16 beta.10

- Owner explicitly authorized implementation, regression checks and publication without another approval or waiting for owner interaction. No claim of Unity visual acceptance.
- Source ced5ce6174ae2ee6170380f0f1c95f711df6fc12; 12752761 bytes; SHA256 3786df647db1c64ea0d71e4dd7d9dff1e67f10c1ff1144732ac03a2e8fc999dd.
- Free edition ended; existing valid keys, data and .anim references remain. Bundled capture expression/pose presets retired.
- Same repository identity and previous versions remain. Only new Photos~/Reports~ output locations; no old-file migration.
- Remaining Unity checks are documented on the public guide and release notes.

## 2026-09-17 beta.11

- Owner explicitly authorized G0-G7 implementation, the HoriCraft/vpm main fast-forward, new tag/prerelease and public download verification. Unity was not launched.
- Source 13751805d29b24d83e54599b471bd11f657a63c0; 12759159 bytes; SHA256 4c88fe6fc8d84d93a58c9460b25490a55ee73a2b057b8270d146058d016443e8.
- Three-purpose header, recent five saves, compact comparison sources and one primary photo action. Background, GIF, startup and wording fixes from the preceding batch are included.
- All previous listing entries and repository IDs/URLs remain identical. Existing keys, Runtime schema, SavedPhotos capture path and ExpressionWorkspace remain unchanged.
- Automated checks include the extracted release ZIP in four compile configurations. Native Unity layout, NDMF rendering, fresh installation and update retention remain for tester verification.

## 2026-09-18 beta.12

Owner explicitly authorized implementation and publication. Source 3b52ebd6babe6c3ec932ebfb7be2d3545f1e8f2a; 12765297 bytes; SHA256 51a765d769e93c98d594028540f57e329f1f8d22d49480463433aa7366799122. Face/history/copy, photography controls and expression guidance improved. Native Unity validation remains pending. Existing entries/IDs/keys and Runtime schema preserved.

## 2026-09-18 beta.13

Owner explicitly authorized implementation/publication and a public beta12 reference. Source b48061f2db21468b1b55a29e18f82fd26df258e1; 12776129 bytes; SHA256 348b8f86f1a2c0b422e0a0565cff5d0e0bac636e7099f48b900d03cfe423ae9f. Purpose-based transfers, capture failure handling, persisted settings and UI clarity. Native Unity validation pending. Old entries, IDs, meta, keys and Runtime schema preserved.

[beta12 review reference](katachia/beta12-review.md)

## Public beta.13 review reference

The owner requested a beta.13 reference readable from ChatGPT, following the beta.12 reference. [beta13 review](katachia/beta13-review.md) and its [frozen changelog](katachia/beta13-changelog.md) describe the shipped source, all 29 feedback dispositions, automatic validation and remaining Unity checks. [Mobile HTML](https://horicraft.github.io/vpm/katachia/review/beta13.html) is static and requires no login or JavaScript. Beta.12 documents remain unchanged. This documentation update does not alter the package, VPM listing, release tag, keys or product repository visibility.

## 2026-09-18 beta.14

Owner authorized implementation and publication. UI history consistency and shape editing; Unity validation pending. Source 87d138b592e6252a82ff0d044ec11207c2896c76. 12792337 bytes, SHA256 8eddcde76115039c9609911869690ec497a48606bf250fd0aa36c4d6234de2e1. Existing version entries, meta GUIDs, keys and Runtime schema preserved. [Review](katachia/beta14-review.md).

## 2026-09-19 beta.15

Owner requested implementation and publication of the save-button relocation, expression flow and distributed-prefab comparison. Source 8355692f4555f8c04e468fdc3bfe86cb96a0d250. 12811123 bytes, SHA256 2d8dd8b617a07023813315c8f7ba70ca0bc37688cc64e8b5f4b938cbc67df389. Existing version entries, meta GUIDs, keys and Runtime schema preserved. Unity validation status is recorded in the product repository. [Review](katachia/beta15-review.md).

## 2026-09-19 beta.16

Owner requested implementation and publication of the save-button relocation, expression flow and distributed-prefab comparison. Source 142bbb9d2385b759e705eb6ee8663aca66ed3349. 12829665 bytes, SHA256 333d0b0b15ee39ae681724d016fea544cc3252586ad32c436374c4a94473459d. Existing version entries, meta GUIDs, keys and Runtime schema preserved. Unity validation status is recorded in the product repository. [Review](katachia/beta16-review.md).

## 2026-09-22 beta.17

Owner explicitly requested beta.17 publication. Source cd661e7dafc12bb1143babfadf2cc94cea6f28eb. 12835984 bytes, SHA256 cbeee4d9124cb88446e609ad79d1fe78007b98f951274cf7643d8817fb1eab3a. NDMF readiness, single-face-only expressions/poses, per-side camera alignment and UI guidance updated. Old versions, meta GUIDs, keys and Runtime schema preserved. Automated checks passed; Unity real rendering and installation remain unverified. [Review](katachia/beta17-review.md).

## 2026-10-14 beta.18

Owner explicitly requested beta.18 publication. Source 5815f5faa327c1b9a7ab4071a25203ddf391267d (branch claude/beta18-sale-fixes-20261011). 12859067 bytes, SHA256 239039e3b09c5aa25a5e7313857149d40f599300bc84fc8f649e0672749a0390. Snapshot BlendShape/material identity fixes, PR#1 hardening (no auto-registration on open, .anim export scope, uninstall preparation, progress and retry fixes), NDMF-not-installed capture, upload ID removed from appearance snapshots, key removal confirmation. Existing version entries and meta GUIDs kept; one file added (Editor/ImageEncoding.cs). Unity was not started.

## 2026-10-14 beta.19

Owner requested publishing a version with key verification disabled (free release). Source 032449272b0f8d221d61d160f4e0fdb6b808db16 (branch claude/beta19-free-20261014). 12859824 bytes, SHA256 5ae3a3e1aff69d107e87c7397cff447122cfcff987802991a6d2251ebc8f60d4. KatachiaEdition.KeyRequired=false opens all features without a key; key verification code and any registered key are kept. Otherwise identical to beta.18. Guide page key step updated. Unity was not started.

## 2026-10-14 beta.20

Owner reported broken NDMF rendering when comparing with a saved face and asked to photograph the scene instead. Source 588cff605df84019d37e3a745174d17b7e10d564 (branch claude/beta20-scene-photo-20261014). 12860398 bytes, SHA256 ceda93a3ecf550cb332edec01bc9dbd28f74ec14fbaad8415d6463e7619be194. Saved-face comparison now overlays saved values on the scene avatar (NDMF preview) instead of cloning the snapshot prefab and rebuilding with NDMF; reference-prefab comparison copies only NDMF-generated assets. No key required. Unity was not started.

## 2026-10-15 beta.21

Owner reported the capture button could not be pressed: entering capture threw on an out-of-range carried-over angle. Source dbb74e378c08060838f4ebb90bb1c1ba9a565847 (branch claude/beta21-capture-button-20261015). 12861325 bytes, SHA256 e51f614826a39f53fe307ed5f810e47a4f24c2e1879b701e29c5dd7ded8c8a62. Angles are clamped into range and a failed view transfer falls back to the front view. Unity was not started.

## 2026-10-15 beta.22

Owner asked to keep the BlendShape sort order and the selected avatar across reloads. Source 02640874d009b90afa434f884a47c30509d8dddd (branch claude/beta22-remember-view-20261015). 12862264 bytes, SHA256 49c6fa765cf7c559797fad2407714577244526b1d4d91189f1fa9220a4d6b406. Sort order is stored in EditorPrefs; the selected avatar is remembered per scene by GlobalObjectId and restored only if it already has the Katachia history component. Unity was not started.

## 2026-10-15 beta.23

Owner approved the recommended UI simplification set and asked for video instead of GIF. Source 4e42437f496cb47b3956a41694f114490d0752a5 (branch claude/beta23-ui-simplify-20261015). 12868301 bytes, SHA256 cac588661ca711bcc2a66c7d1a7513eee6f6b784a6987dbcd1f6e09f0662421d. Adds PNG/GIF/Video format buttons and MP4 export via UnityEditor.Media.MediaEncoder (H.264 Main), always-visible filter summary and sort buttons, and an empty state for avatar selection. One file added (Editor/ComparisonVideo.cs). Unity was not started; actual MP4 output is unverified.

## 2026-10-17 beta.24

Owner found it tedious that starting an expression switched the preview to saved-face comparison. Source b83c0c487c20f5eac76db0375f3297d3af3ee35a (branch claude/beta24-expression-view-20261017). 12868504 bytes, SHA256 d5588aa87a8f0bbeed37c28532f2d4e411d6427a09b4b37a06fbcdeb9be60d0a. Starting an expression keeps the current preview mode (photography falls back to the current face). Unity was not started.

## 2026-10-17 beta.25

Owner found expression saving slow and asked to start new expressions from existing ones (history and external .anim). Source 63eda2f938126e234bcf58deb4c5ea4e113138a6 (branch claude/beta25-fast-expression-save-20261017). 12872143 bytes, SHA256 892e1a205579705330f44d5217f65e97073cbbb763e23a70151332be0194a22f. Expression save no longer clones the avatar, rebuilds it with NDMF and takes unused photos, and no longer refreshes the whole AssetDatabase. New: create a new expression from a saved expression or an external .anim. One file added (Editor/ExpressionTemplates.cs). Unity was not started.

## 2026-10-21 beta.26

Owner requested publishing beta.26 to update through ALCOM. Source 55dde96f9688ad1f1143f8e6d019e0e68b37faaf. 12875216 bytes, SHA256 85ed1c7c0ddbadbb1df92e5277fb818873b60338e27c228764b2240278ad4f1c. Adds an optional Hierarchy Ctrl+G mode (default OFF) to toggle selected objects between inactive + EditorOnly and active + Untagged, with grouped Undo and prefab-instance override recording. Multiple selections are unified. Prefab assets/stages and preview scenes are excluded. 4 compile configurations, 46 regression suites and 991 translation keys checked. Actual shortcut conflicts, Unity Undo/Redo and restart persistence remain unverified. No key required. Prior versions remain unchanged.

## 2026-10-24 beta.27

Owner approved publishing beta.27 for visual checks through ALCOM. Source f0095d50d495b35131fe4fb79385fc625e86b6b7. 12871759 bytes, SHA256 f022a33bda04a37c880dbdaf3303a717e9e00206668526beee8f21d93dab011e. Simplifies UI wording and removes redundant secondary labels in settings, expressions, comparison and photography. Groups the external .anim field and draft action in a wrapping row. Keeps editing state, limitations, errors and important save/Undo notices. Processing and storage formats are unchanged. Four compile configurations, 46 regression suites and 979 translation keys checked. Actual appearance, narrow layouts and long filenames remain unverified in Unity. Existing versions are preserved; no key required.

## 2026-10-24 beta.28

Owner approved the five visual-review fixes and the duplicate unregistered-avatar guidance, and publication through ALCOM. Source 9810d99ca28830fbbe03a0722fb4e5c1d9fcf364. 12871673 bytes, SHA256 41440e0b2d82c73eb6a51f524bd78d9832dd7a0f1a5f73c82b76d059f603c192. Hides the product-key card when keys are not required, reduces normal NDMF status to one line, moves diagnostic explanations into diagnostics, shortens timestamp/texture-copy labels, removes the duplicate expression-history title and empty-count explanation, and keeps registration errors visible without repeating selection instructions. Existing saved data, settings and key registration are preserved. Four compile configurations, 46 regression suites and 977 translation keys checked. Actual beta.28 appearance remains unverified in Unity. Previous releases remain unchanged.

## 2026-11-26 beta.29

Tester update for the redesigned UI and PC-wide save slots. Source 4a0018fb841ce9be55683009dd709fee988b7966. 12889340 bytes, SHA256 f4bf7ead5145e5b5e5038d168c2fe62ec5c12cb4031d8bcfc589cfb824dc4af1. The free limit is five manual saved faces across projects. Registration originals, automatic backups and expressions are outside the limit. If an older avatar's original cannot be recognized, its earliest manual save is exempt. A valid expansion key only lifts the slot limit. This version retains the fixed repository URL and all previous catalog entries. Unity acceptance is pending.

## 2026-11-26 beta.30

Aligns the Katachia window and ordinary buttons with the Unity Editor light and dark themes. Refines the save, capture and delete colors and their interaction states. Source 23b0578ee5dda10a9029b005caab79fbb986737c. 12889873 bytes, SHA256 7471a17196478e948257d01e5c91f5e9c8010d4254d25c2c345a4da0f100caa5. All 22 prior versions are retained in the same catalog.

## 2026-11-27 beta.31

Places History in the top-right header and refines readability in both Unity themes. Capture and saved-face photos use the live preview rendering path. Source 1ce7af7f35b5167da464154c8feea12a9d927709. 12880219 bytes, SHA256 d5b81dcf3f75a8f5b1c17b633da239d60f3b49ebc13ed806b81b0f74231d440f. All 23 prior versions remain in the same catalog.

## 2026-11-27 beta.32

Removes unused full NDMF build helpers after switching capture and saved-face photos to live preview rendering. Source 6bc7f2236912c34eb75a618e5b58968c9d23f44f. 12877353 bytes, SHA256 b4acebb30a175f396114bb1e9855988890de12f9befee36ca95bec5530aec264. All 24 prior versions remain in the same catalog.

## 2026-11-27 beta.33

Adds the HoriCraft BOOTH link to the prefilled X post from capture results. Source b571690d92148f10e9dbf39731676e40edf12f9c. 12877421 bytes, SHA256 6545510bc8998b27191e9ff916b1943e29978ed29b16c85c25ed14529957274b. All 25 prior versions remain in the same catalog.

## 2026-11-28 beta.34

Adds all-scene save slot management in History and shared comparison controls for live comparison and photography. Source d6a3d22d805f7df8e556ef3ddb422c56dd70ca0b. 12881895 bytes, SHA256 804f73d69c9126526387b31df22f164e55b192e60bca4295794eba86ea59e650. All 26 prior versions remain in the same catalog.

## 2026-12-03 beta.35

Makes the saved-face deletion confirmation stand out and standardizes the Cancel button label. Source 03f8683ca582ca9ac184d5e14eabff7c9d28e532. 12882215 bytes, SHA256 c57dacaf737997980264b06030fea70e30e356aea95203bf76248ec266b0bf49. All 27 prior versions remain in the same catalog.

## 2026-12-03 beta.36

Adds red Delete buttons and allows queued removal of saved faces from closed scenes in the same project. The list and quota update immediately, and the scene record is removed on its next save. Source bcc56ab675ced915f0cf8d196b1d684b0f4978b5. 12885081 bytes, SHA256 063848370f43999dd50aee0c88003fe4bbe0481b2878e4ded052d92d3cd65ea4. All 28 prior versions remain in the same catalog.

## 2026-12-03 beta.37

Applies a shared warning and deletion palette across Katachia. Confirmation panels distinguish undoable and irreversible actions before the user confirms. Source 98973241975ed5eccf578e53873f4b8e75a33c2c. 12884401 bytes, SHA256 6df040b5dea15ed90c49b8472b835b940e039c8825dcde2e9fcae117bbf62c63. All 29 prior versions remain in the same catalog.

## 2026-12-03 beta.38

Exports the displayed frame as a single or side-by-side PNG, or displays the Before/After pair as an alternating GIF or MP4. Removes multiple-angle capture settings and uses the visible frame when NDMF has not applied. Saves face values separately from the optional photo. Includes bulk save-slot cleanup and the preview layout update. Source 2e39f3d398ae03509c7fe7a05f122d8c21f65568. 12883338 bytes, SHA256 8b33dc1e79f403ab885524b8c0db6e1c43c356b98c858233068572fcc8f1555d. All 30 prior versions remain in the same catalog.

## 2026-12-04 beta.39

Centered split PNG capture and a simpler capture and saved-face history layout. Source 96096d4770589118d1bd53522df59b90249669f2. 12884395 bytes, SHA256 72eead5383eeed9da82aa0fae524f6e263a01f7c983916516e15e66af3fb2199. All 31 prior versions remain in the same catalog.

## 2026-12-04 beta.40

UI review applied across Katachia. Source 8a2b98e727f6e4edcc07e06b2c25c35a58e4c249. 12886655 bytes, SHA256 72a865eb51f2036578d9cb1bd23bbdaa2f25e01af66c015517a39fed9cfacfab. All 32 prior versions remain in the same catalog.

## 2026-12-06 beta.41

Builds remove Katachia history components for Avatar Optimizer compatibility. The uninstall cleanup moved to Settings, History has a Close button, and a dedicated NDMF camera renders external hair and clothing in editing, comparison, expressions, and capture. ALCOM shows HoriCraft Katachia for both the listing and the new package version. Source 520d642c0db6f28d2b256c640821f68ebea9c121. 12888267 bytes, SHA256 b991542ab051589e576289be51a1820a041961669dcb591801b11bc6e5cdd7ae. All 33 prior versions remain in the same catalog.

## 2026-12-06 beta.42

Hold the NDMF preview during tab switches to prevent a brief hair position shift. The Before menu opens the optional avatar Prefab field in comparison and capture. Source 5db260c82138443b210a3d3c8d33daa91e1707a3. 12890749 bytes, SHA256 32eabe3088ba05eec1e9a95077a0ae08594d7eb5bdf63fd3f18fa938a3bdc32a. All 34 prior versions remain in the same catalog.

## 2026-12-06 beta.43

Pin face and expression save controls to the bottom of the right pane, including when the preview is hidden. Remove the vertical split so the left pane fits its controls and scrolls only on overflow. Source fc35ad0c4d9f43dc3f56093a19ca03f9c9cc433b. 12889481 bytes, SHA256 bce34acbef66db5ffcb93e358f7fd773edea0260f12320e375ab39ac9824fba3. All 35 prior versions remain in the same catalog.

## 2026-12-06 beta.44

Let testers move the live preview into a separate window and dock it again. Keep the part filters on one row and scroll horizontally when they overflow. Source eef714814b86f7be2a7fff52528ba417a94b526b. 12892589 bytes, SHA256 58062a1d96a9d1159ae2aa2fe68068fc246bc3ac7c679f11168a3eb0a909b64f. All 36 prior versions remain in the same catalog.

## 2026-12-06 beta.45

Move the preview window button to its own row and improve detaching and docking. Enable the Hierarchy Ctrl+G shortcut by default while retaining explicit opt-outs. Source 69a40255b2934f244d2ebf7fe86f4dcfd147c880. 12893423 bytes, SHA256 6753b704425bbd1f73a92753d82e5d24652a57d4d4e738939cd3c1287233a348. All 37 prior versions remain in the same catalog.

## 2026-12-06 beta.46

Add studio-style save and capture feedback, a comparison difference filter, PC-wide saved-face history with one-click apply, and a hide-preview button. Update Settings and BOOTH links, and fix overflow in the part filter row. Source 8051e5048e1bc3da4ba24bbcb1c800cf685e2320. 12907675 bytes, SHA256 889041854c4ab6ec2790acf51fb4b751cc2099e6dab8b4a5c6d5dab2a7cea300. All 38 prior versions remain in the same catalog.

## 2026-12-06 beta.47

Add a premium save-slot unlock pass purchase button beside the save-slot organizer, in History save-slot management, and in the top Settings card. The buttons hide when save slots are unlocked. Source 801a39572896fe6d16dbd42492049aae870c0e62. 12908605 bytes, SHA256 78afb35b9eaead1f27febf6bf32cd647712459ad2515e381357f8eab50f5ca57. All 39 prior versions remain in the same catalog.

## 2026-12-06 beta.48

Move the preview restore buttons, combine saved faces and save-slot management, and let users apply older saves across scenes and projects. Organize capture and X sharing into three steps and simplify Japanese labels. Source 491199a7039a153036dd1ad5e4ffd2b0fc8a224e. 12915228 bytes, SHA256 398dc235f8eb287e5286fdb986d3ad2acc70ce62cb30e5f7b0e215c3f26f4cc2. All 40 prior versions remain in the same catalog.

## 2026-12-06 beta.49

Unify the save, slot, purchase, and settings buttons. Save new faces using face meshes only and preserve older histories. Simplify auto-save labels and the Before menu. Default to a split comparison with an adjustable divider, add a dedicated background panel, and put capture and X sharing next to the preview. Source f5e4d2e0b0b5270e4bbc3a311d6aa4b297803bf0. 12919253 bytes, SHA256 677e4cd4e7a9bb25e8c7ed3fccd0820d1133f3925d6c235b5f162f38c6e56c30. All 41 prior versions remain in the same catalog.

## 2026-12-06 beta.50

Refresh the design system with flat buttons and apply the OS font for Japanese. Add a shared thumbnail picker for Before/After and update the capture and X sharing controls. Apply faces from Saved Faces, organize save slots, and restore backups from Settings. Source 456ded9c750eb0eab6feb3c650c16da8f5d0443a. 12922198 bytes, SHA256 fe107a12a4da177052b6f1ccc3745ea16e3e50cedf7d96fc8ba734208d16c0f2. All 42 prior versions remain in the same catalog.

## 2026-12-06 beta.51

Refresh main tabs and capture steps, improve button contrast and action colors, and remove the overlapping Before / After tooltip on the capture screen. Source 2790b1f4575f5515589e17e7ce2c3afdd1f136b2. 12922990 bytes, SHA256 02f9b8bef42fa90f2f39a903276d9f81696e8a512631055224b590817d752925. All 43 prior versions remain in the same catalog.

## 2026-12-07 beta.52

Restore Unity neutral grays, distinguish actions by color, and improve tab, filter, capture and X sharing controls. Source ab0928f7c8200eefd9270bb5472ce0df8b84c7b8. 12923148 bytes, SHA256 76f93178bf7a04e87b5674203bc3e504c1c4c8a39246389688591929d0bac011. All 44 prior versions remain in the same catalog.

## 2026-12-07 beta.53

Unify save-slot expansion labels, guide users to the code field and update the production verification key. 12923578 bytes, SHA256 243917f3dc252a576269322b72680145aeaa7c630a65ee731548bd3acc31705e. All 45 prior versions remain in the same catalog.

## 2026-12-07 beta.54

Restore window text after scene changes, unify expansion-code labels and show a confirmation when a code is applied. 12925930 bytes, SHA256 a1972668929c4e2d6aac9c3ac69b8a715c5aef912157036dc0eade98ef785d4a. All 46 prior versions remain in the same catalog.

## 2026-12-07 beta.55

Update the BOOTH product link in Settings and the prefilled X post. 12926082 bytes, SHA256 92b210c337480dd9a8c275d8513bcadea03330435dd04946cc30391f8ebd98fe. All 47 prior versions remain in the same catalog.

## 2026-12-07 beta.56

Refine the interface and support copying GIF and MP4 files for X posts on Windows. 12927313 bytes, SHA256 a668d382e49682343c04766c8aefe58b1f4b56685fdd102428ae1fe28c0cf906. All 48 prior versions remain in the same catalog.

## 2026-12-07 beta.57

Organize saved face history and simplify Settings. 12925679 bytes, SHA256 8cf375ec97557bf5bb16cbba5d3f042945dda38bb64ed232a889d0f605fdb48a. All 49 prior versions remain in the same catalog.

## 2026-12-07 beta.58

Fix Undo and Redo and simplify comparison source selection. 12925811 bytes, SHA256 a52ea3d73f05d4a6ec9970f12c0acff57a66ec27ccc18c92eabca7a1b17cbf32. All 50 prior versions remain in the same catalog.

## 2026-12-07 beta.59

Standardize corner radii for comparison and photo labels, badges, and chips. 12925913 bytes, SHA256 c67025c43e84287253eabebefaf0c54bf12e13f860ff28e44cb0877b40ce6ed0. All 51 prior versions remain in the same catalog.

## 2026-12-07 beta.60

Improve Before / After layout, source selection, and preview continuity between editing and photography. 12927381 bytes, SHA256 632cd2ead96d614cb87884a80e2eab398dd849ec2a98b14218639c265245bd23. All 52 prior versions remain in the same catalog.
