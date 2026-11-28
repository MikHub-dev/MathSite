#!/usr/bin/env python3
# Version : 1.0
# =====================================================================
# Construit autres-matieres-data.js (onglet « Préparations aux autres matières » de Pratiquer)
# à partir de autres-matieres/transcriptions.md (une section « ## » par fiche).
# Les photos des cahiers ne sont JAMAIS publiées (dépôt public) : seuls leur nombre et les liens
# de leurs codes QR sont gardés ; les schémas utiles sont redessinés en SVG (outils/autres-matieres-svg.py).
#
# Chaque fiche reçoit : sa matière, son titre, le nombre de photos d'origine, sa transcription (HTML, via pandoc)
# et ses liens (codes QR décodés + adresses imprimées sur la fiche).
# Les codes QR : ajouter leurs liens dans QR ci-dessous (clé = nom de la photo), ils s'affichent
# en tête des liens de la fiche avec l'étiquette « Code QR ».
#
# Usage : python3 outils/autres-matieres.py   (depuis la racine de MathSite, pandoc requis)
# =====================================================================
import json, re, subprocess, pathlib

RACINE = pathlib.Path(__file__).resolve().parent.parent
SOURCE = RACINE / "autres-matieres" / "transcriptions.md"
SORTIE = RACINE / "autres-matieres-data.js"

# Photos de chaque fiche, dans l'ordre des sections « ## » du fichier source.
PHOTOS = [
    ["20261128_170405", "20261128_170411"],                 # Maths – Chapitre 4
    ["20261128_170424"],                                     # Maths – Chapitre 5
    ["20261128_165952", "20261128_165959"],                 # SVT – Activité 1
    ["20261128_170011", "20261128_170024"],                 # SVT – Activité 2
    ["20261128_170136"],                                     # SVT – TP digestion chimique (sujet)
    ["20261128_170143", "20261128_170120"],                 # SVT – TP compte-rendu
    ["20261128_170238"],                                     # SVT – Bilan + corrigé Activité 2
    ["20261128_170215"],                                     # SVT – TP intestin grêle
    ["20261128_170220"],                                     # SVT – Villosités + bilan
    ["latin-deuxieme-declinaison"],                          # Latin – La deuxième déclinaison (photo envoyée le 28/11 au soir)
    ["20261128_164937"],                                     # Latin – L'origine de Rome
]

# Liens des codes QR décodés sur les photos (clé = photo).
QR = {"latin-deuxieme-declinaison": ["http://college.nathan.fr/dixit25-26"]}  # « Toutes les ressources » (Nathan)

MATIERES = {"MATHÉMATIQUES": "maths", "SVT": "svt", "LATIN": "latin"}


def html(md):
    out = subprocess.run(["pandoc", "-f", "markdown", "-t", "html", "--wrap=none"],
                         input=md, capture_output=True, text=True, check=True).stdout
    # Réponses de l'élève et annotations du professeur : repérées par leurs crochets.
    def balise(cls, m):
        precision = m.group(1).strip(" ,()").replace("(", "").replace(")", "")
        avant = f'<small class="am-precision">{precision}</small> ' if precision else ""
        return f'<span class="{cls}">{avant}{m.group(2).strip()}</span>'
    out = re.sub(r"<strong>\[Élève([^:\]]*):(.*?)\]</strong>", lambda m: balise("am-eleve", m), out, flags=re.S)
    out = re.sub(r"<strong>\[Prof \(rouge\)([^:\]]*):(.*?)\]</strong>", lambda m: balise("am-prof", m), out, flags=re.S)
    out = re.sub(r"(?<![\"=])(https?://[^\s<]+)", r'<a href="\1" target="_blank" rel="noopener">\1</a>', out)
    return out.strip()


def main():
    texte = SOURCE.read_text(encoding="utf-8")
    fiches, matiere, cle = [], None, None
    for bloc in re.split(r"(?m)^(?=#{1,2} )", texte):
        m1 = re.match(r"# (.+)", bloc)
        if m1 and not bloc.startswith("## "):
            matiere = MATIERES.get(m1.group(1).strip())
            continue
        m2 = re.match(r"## (.+)", bloc)
        if not m2 or not matiere:
            continue
        titre = m2.group(1).strip()
        corps = bloc[m2.end():].strip().rstrip("-").strip()
        photos = PHOTOS[len(fiches)]
        liens = [{"type": "qr", "url": u, "photo": p} for p in photos for u in QR.get(p, [])]
        for u in re.findall(r"https?://[^\s)<>;]+", corps):
            if u not in [l["url"] for l in liens]:
                liens.append({"type": "imprime", "url": u})
        corps = re.sub(r"(?m)^###", "####", corps)
        fiches.append({
            "id": f"{matiere}-{len(fiches) + 1}", "matiere": matiere, "titre": titre,
            "nbPhotos": len(photos), "liens": liens, "html": html(corps)
        })
    assert len(fiches) == len(PHOTOS), (len(fiches), len(PHOTOS))
    SORTIE.write_text(
        "// Version : 1.0 — généré par outils/autres-matieres.py (ne pas modifier à la main)\n"
        "// Fiches de « Préparations aux autres matières » : transcriptions et liens (aucune photo).\n"
        "window.AUTRES_MATIERES_FICHES = " + json.dumps(fiches, ensure_ascii=False, indent=1) + ";\n",
        encoding="utf-8")
    print(f"{len(fiches)} fiches écrites dans {SORTIE.name}")


if __name__ == "__main__":
    main()
