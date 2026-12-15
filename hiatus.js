document.addEventListener("DOMContentLoaded", () => {
    document.title = "On Hiatus | The Keyframe Awards";
    document.body.innerHTML = `
        <header class="navbar" style="justify-content: center;">
            <div class="logo">Keyframe Awards</div>
        </header>
        <main style="min-height: 85vh; display: flex; align-items: center; justify-content: center; padding: 110px 20px 60px; text-align: center;">
            <div style="max-width: 680px; width: 100%; background: rgba(26, 0, 51, 0.55); border: 1px solid rgba(157, 0, 255, 0.35); box-shadow: 0 0 35px rgba(157, 0, 255, 0.2); backdrop-filter: blur(12px); border-radius: 20px; padding: 50px 35px;">
                <div style="display: inline-flex; align-items: center; gap: 8px; padding: 6px 16px; border-radius: 999px; font-size: 0.85rem; font-weight: 600; text-transform: uppercase; letter-spacing: 2px; color: var(--neon-cyan); background: rgba(0, 240, 255, 0.08); border: 1px solid rgba(0, 240, 255, 0.35); margin-bottom: 24px;">
                    <span style="width: 8px; height: 8px; border-radius: 50%; background: var(--neon-cyan); box-shadow: 0 0 10px var(--neon-cyan);"></span>
                    Status Update
                </div>
                <h1 class="animated-gradient-text" style="font-size: 2.8rem; margin-bottom: 18px; line-height: 1.15;">We’re On Hiatus</h1>
                <p style="font-size: 1.1rem; color: #d4c8e8; line-height: 1.7; max-width: 540px; margin: 0 auto;">
                    The Keyframe Awards is currently taking a step back and pausing all voting, events, and updates for now. Thank you to everyone who supported, voted, and shared edits with us.
                </p>
            </div>
        </main>
        <footer>
            <div class="copyright" style="border-top: none; padding-top: 0;">
                <p>&copy; 2026 The Keyframe Awards. All rights reserved.</p>
            </div>
        </footer>
    `;
});
