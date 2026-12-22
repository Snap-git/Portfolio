from pathlib import Path
import re

path = Path("src/pages/senza/SenzaProject.tsx")
text = path.read_text(encoding="utf-8")

# Remove the entire wearable section containing generated physical-product imagery.
text, count = re.subn(
    r'\n\s*<Chapter n=\{4\} dark title="Introducing SENZA">.*?</Chapter>',
    "", text, count=1, flags=re.S
)
if count != 1:
    raise SystemExit("Could not identify the generated physical-product section")

# Remove the oversized year treatment while keeping the smaller scenario labels.
text = re.sub(r'\n\s*<div className="sz-year">2075</div>', "", text)

# The following media entries were placeholder-only files and never supplied.
for key in ("reveal", "product", "layers", "walkthrough", "demo", "recording",
            "hand", "experiments", "conclusion"):
    text = re.sub(
        rf"\n\s*<Media ids=\{{\[[^\]]*'{key}'[^\]]*\]\}}[^>]*/>",
        "", text
    )

# Remove now-unused placeholder-only gallery and visualization references.
text = re.sub(r"<Media ids=\{\['closing','render','conclusion'\]\}/>", "", text)
text = text.replace(
    'caption="Exploring the relationship between form and anatomy."',
    'caption="Concept illustration · exploring form and placement."'
)
text = re.sub(
    r"<Media ids=\{\['iterations','cad','physical'\]\}[^>]*/>",
    '<Media ids={["iterations","cad"]} caption="Concept illustration: comparing wearable iterations."/>' ,
    text
)
path.write_text(text, encoding="utf-8")

# Remove obsolete styling that existed solely for the removed product wrappers.
css = Path("src/pages/senza/senza.css")
style = css.read_text(encoding="utf-8")
style = re.sub(r"\n\.sz-product-image[^\n]*\n(?:[^\n]*\n){0,3}", "\n", style)
css.write_text(style, encoding="utf-8")
