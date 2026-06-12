from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

directory = Path(__file__).parent
files = [directory / "2E93229F-0A72-4FA8-BD87-8F19DE1BB776.jpg"]
files.extend(sorted(directory.glob("IMG_*.HEIC.png")))

cell_width = 260
image_height = 180
label_height = 34
gap = 12
columns = 4
rows = (len(files) + columns - 1) // columns

sheet = Image.new(
    "RGB",
    (
        columns * cell_width + (columns - 1) * gap,
        rows * (image_height + label_height) + (rows - 1) * gap,
    ),
    "#f8fafc",
)
draw = ImageDraw.Draw(sheet)
font = ImageFont.load_default()

for index, file_path in enumerate(files):
    image = Image.open(file_path).convert("RGB")
    ratio = max(cell_width / image.width, image_height / image.height)
    resized = image.resize((round(image.width * ratio), round(image.height * ratio)))
    left = (resized.width - cell_width) // 2
    top = (resized.height - image_height) // 2
    crop = resized.crop((left, top, left + cell_width, top + image_height))

    x = (index % columns) * (cell_width + gap)
    y = (index // columns) * (image_height + label_height + gap)

    sheet.paste(crop, (x, y))
    draw.rectangle([x, y + image_height, x + cell_width, y + image_height + label_height], fill="#07172f")
    label = file_path.name.replace(".HEIC.png", "").replace(".jpg", "")
    draw.text((x + 12, y + image_height + 11), label, fill="#f7c948", font=font)

sheet.save(directory / "ql-contact-sheet.jpg", quality=90)
