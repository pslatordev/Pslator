# PSLATOR 5 — Browser Edition 1.0.0

A static, iPad-friendly PS5-inspired dashboard and experimental PS4 CPU research sandbox. No Node/Vite build is required.

## Deploy from iPad
1. Extract the ZIP in the iPad Files app.
2. Upload the **contents** of this folder to the root of your GitHub repository, preserving folders (`js/core`, `js/formats`, `js/platform`, `assets`, `.github/workflows`).
3. Replace old `index.html` and `style.css`. Remove obsolete old JS files only if they are no longer referenced.
4. Commit to `main`.
5. In repository Settings → Pages, select **GitHub Actions**.
6. Wait for the `Deploy PSLATOR 5` workflow to finish with a green check.
7. Open the Pages URL in Safari. If the previous version is cached, close the tab and reopen it.

## Implemented
- Console-inspired horizontal game carousel with touch gestures, arrow controls and keyboard navigation.
- Selected-game hub with dynamic background.
- Local library metadata stored in localStorage.
- Limited `.pkg`/`.fpkg` header recognition; no package decryption or extraction.
- ELF64 header inspector module.
- Experimental x86-64 interpreter for a small subset of instructions, with a CPU test bench.
- Placeholder Orbis kernel interfaces returning ENOSYS for unimplemented functions.
- WebGPU and Gamepad API capability checks.
- JSON library backup, PWA shell and static GitHub Pages deployment.

## CPU sandbox limits
Supported instructions are intentionally limited to NOP, MOV register-immediate, ADD/SUB RAX immediate, limited register-to-register MOV, XOR EAX,EAX, short relative JMP, RET, HLT. There is no full decoder, paging/MMU, interrupts, floating point/SSE/AVX, multithreading, syscall ABI, dynamic linker, ELF loading, SELF unwrap, guest memory model or full x86-64 semantics. The sandbox is a test harness, not a PlayStation CPU implementation.

## Critical limitations
This does not boot PS4 or PS5 executables and cannot run GTA V or GTA VI. It does not decrypt packages, bypass license/DRM checks, extract protected content, emulate Orbis/Prospero system services, translate GNM/AGC graphics commands, or provide audio/network/save HLE. The kernel and graphics portions are interface placeholders. It is not a replacement for shadPS4 or a native emulator.

PS4 uses an x86-64 AMD Jaguar CPU; Sony's own PS4 specification guide lists that architecture. However, a console emulator also needs substantial system software, graphics, audio, memory, threading and game compatibility work. An instruction demo alone is not enough.
