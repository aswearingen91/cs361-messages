async function encode(file, message) {
    const form = new FormData();
    form.append("image", file);
    form.append("message", message);

    const resp = await fetch("http://localhost:8080/encode", {
        method: "POST",
        body: form
    });

    const blob = await resp.blob();
    return blob; // PNG with embedded message
}

async function decode(file) {
    const form = new FormData();
    form.append("image", file);

    const resp = await fetch("http://localhost:8080/decode", {
        method: "POST",
        body: form
    });

    return await resp.json();
}
