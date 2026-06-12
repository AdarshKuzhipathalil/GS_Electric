from pathlib import Path

from PIL import Image, ImageOps

directory = Path(__file__).parent

logo = Image.open(directory / "logo.png").convert("RGB")
favicon = ImageOps.contain(logo, (448, 448))
favicon_canvas = Image.new("RGB", (512, 512), "white")
favicon_canvas.paste(
    favicon,
    ((favicon_canvas.width - favicon.width) // 2, (favicon_canvas.height - favicon.height) // 2),
)
favicon_canvas.save(directory / "favicon.png", optimize=True)

project = Image.open(directory / "project-renovatie-overzicht.jpg").convert("RGB")
project = ImageOps.fit(project, (1200, 630), method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))

overlay = Image.new("RGBA", project.size, (7, 23, 47, 75))
preview = Image.alpha_composite(project.convert("RGBA"), overlay).convert("RGB")
preview.save(directory / "social-preview.jpg", quality=84, optimize=True, progressive=True)

project_web = ImageOps.fit(
    Image.open(directory / "project-renovatie-overzicht.jpg").convert("RGB"),
    (1400, 1050),
    method=Image.Resampling.LANCZOS,
    centering=(0.5, 0.5),
)
project_web.save(
    directory / "project-renovatie-overzicht.jpg",
    quality=82,
    optimize=True,
    progressive=True,
)
