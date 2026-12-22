from pathlib import Path
import cv2
import numpy as np

source = Path(r"C:\dev\senza-stitch-export\Sketches")
target = Path("public/senza/product")

# Perspective corners were selected from the visible paper edges in the source photos.
studies = [
    ("WhatsApp Image 2026-11-26 at 3.43.16 AM.jpeg", "form-exploration-sheet.jpg",
     [(223, 109), (1404, 103), (1404, 977), (214, 969)], (1185, 875)),
    ("WhatsApp Image 2026-11-26 at 3.43.17 AM (1).jpeg", "wearable-concept-sketches.jpg",
     [(216, 212), (1398, 210), (1396, 1025), (245, 1050)], (1182, 835)),
]

for filename, output, corners, size in studies:
    image = cv2.imread(str(source / filename), cv2.IMREAD_COLOR)
    src = np.float32(corners)
    width, height = size
    dst = np.float32([[0, 0], [width - 1, 0], [width - 1, height - 1], [0, height - 1]])
    matrix = cv2.getPerspectiveTransform(src, dst)
    paper = cv2.warpPerspective(image, matrix, size, flags=cv2.INTER_CUBIC)

    # Flatten broad lighting variation while retaining fine graphite and ink strokes.
    lab = cv2.cvtColor(paper, cv2.COLOR_BGR2LAB)
    light, a, b = cv2.split(lab)
    illumination = cv2.GaussianBlur(light, (0, 0), 55)
    flattened = cv2.addWeighted(light, 1.22, illumination, -0.22, 8)
    flattened = cv2.normalize(flattened, None, 0, 255, cv2.NORM_MINMAX)
    clean = cv2.cvtColor(cv2.merge((flattened, a, b)), cv2.COLOR_LAB2BGR)
    cv2.imwrite(str(target / output), clean, [cv2.IMWRITE_JPEG_QUALITY, 94])
    print(f"{filename} -> {target / output}")
