export async function logout() {
    await fetch('/api/auth/logout', {
        method: 'POST',
    });

    // Force session reload
    window.location.reload();
}
