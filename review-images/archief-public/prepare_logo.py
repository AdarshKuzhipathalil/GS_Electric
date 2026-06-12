from pathlib import Path

from PIL import Image

directory = Path(__file__).parent
source = directory / "fb19d020-cd15-455e-8ce9-27672d003add.png"
output = directory / "logo.png"

image = Image.open(source).convert("RGB")

pixels = image.load()
xs = []
ys = []
threshold = 245

for y in range(image.height):
    for x in range(image.width):
        red, green, blue = pixels[x, y]
        if red < threshold or green < threshold or blue < threshold:
            xs.append(x)
            ys.append(y)

bbox = (min(xs), min(ys), max(xs) + 1, max(ys) + 1) if xs else None

if bbox:
    left, top, right, bottom = bbox
    padding = 70
    left = max(0, left - padding)
    top = max(0, top - padding)
    right = min(image.width, right + padding)
    bottom = min(image.height, bottom + padding)
    image = image.crop((left, top, right, bottom))

image.save(output, quality=95)
