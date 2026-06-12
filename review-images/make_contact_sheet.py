from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

directory = Path(__file__).parent
files = sorted(p for p in directory.glob("*.jpg") if p.name != "contact-sheet.jpg")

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
    image.thumbnail((cell_width, image_height))

    frame = Image.new("RGB", (cell_width, image_height), "#d1d5db")
    frame.paste(image, ((cell_width - image.width) // 2, (image_height - image.height) // 2))

    x = (index % columns) * (cell_width + gap)
    y = (index // columns) * (image_height + label_height + gap)

    sheet.paste(frame, (x, y))
    draw.rectangle([x, y + image_height, x + cell_width, y + image_height + label_height], fill="#07172f")
    draw.text((x + 12, y + image_height + 11), file_path.stem, fill="#f7c948", font=font)

sheet.save(directory / "contact-sheet.jpg", quality=90)
