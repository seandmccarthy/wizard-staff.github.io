import init, { generate, buffer_ptr, width, height } from './pkg/wizard_staff.js';

function exportStaffAsPng(sourceCanvas, seed) {
    const w = width();
    const h = height();
    const scale = 6;

    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = w * scale;
    exportCanvas.height = h * scale;
    const ectx = exportCanvas.getContext('2d');
    ectx.imageSmoothingEnabled = false;
    ectx.drawImage(sourceCanvas, 0, 0, w * scale, h * scale);

    exportCanvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `wizard-staff-${seed || 'staff'}.png`;
        a.click();
        URL.revokeObjectURL(url);
    }, 'image/png');
}

async function run() {
    const wasm = await init();

    const seedInput = document.getElementById('seed');
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');

    function update() {
        generate(seedInput.value);

        const w = width();
        const h = height();
        const ptr = buffer_ptr();

        const pixels = new Uint8ClampedArray(wasm.memory.buffer, ptr, w * h * 4);
        const imageData = new ImageData(pixels, w, h);
        ctx.putImageData(imageData, 0, 0);
    }

    seedInput.addEventListener('input', update);
    update();

    document.getElementById('save').addEventListener('click', () => {
        exportStaffAsPng(canvas, seedInput.value);
    });
}

run();
