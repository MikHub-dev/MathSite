#!/usr/bin/env python3
# Version : 1.0
# =====================================================================
# Dessine en SVG les schémas utiles aux évaluations de « Préparations aux autres matières »
# (ils remplacent les photos des fiches : aucune photo d'élève n'est publiée sur le site).
# Sortie : autres-matieres/svg/<nom>.svg, et la liste FIGURES (nom, titre, fiche) dans
# autres-matieres-figures.js pour la page.
# Usage : python3 outils/autres-matieres-svg.py   (depuis la racine de MathSite)
# =====================================================================
import json, math, pathlib

RACINE = pathlib.Path(__file__).resolve().parent.parent
DOSSIER = RACINE / "autres-matieres" / "svg"

ENCRE, BLEU, ROUGE, VERT, GRIS, PAPIER = "#1f2633", "#2f6fdb", "#d6453d", "#2e9b57", "#8a93a6", "#fbfaf6"
STYLE = f"""<style>
  text {{ font-family: Inter, Arial, sans-serif; font-size: 14px; fill: {ENCRE}; }}
  .t {{ font-size: 16px; font-weight: 700; }}
  .p {{ font-size: 12px; fill: #4a5366; }}
  .trait {{ fill: none; stroke: {ENCRE}; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }}
  .fin {{ fill: none; stroke: {GRIS}; stroke-width: 1; }}
  .pointille {{ fill: none; stroke: {GRIS}; stroke-width: 1.5; stroke-dasharray: 5 4; }}
  .bleu {{ stroke: {BLEU}; }} .rouge {{ stroke: {ROUGE}; }} .vert {{ stroke: {VERT}; }}
</style>"""


def svg(l, h, corps, titre):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {l} {h}" width="{l}" height="{h}" role="img">'
            f'<title>{titre}</title>{STYLE}'
            f'<rect x="1" y="1" width="{l-2}" height="{h-2}" rx="14" fill="{PAPIER}" stroke="#d9dce3"/>{corps}</svg>')


def txt(x, y, s, cls="", ancre="middle", couleur=None, taille=None):
    c = f' class="{cls}"' if cls else ""
    f = f' style="fill:{couleur}' + (f';font-size:{taille}px' if taille else "") + '"' if couleur else (f' style="font-size:{taille}px"' if taille else "")
    return f'<text x="{x}" y="{y}" text-anchor="{ancre}"{c}{f}>{s}</text>'


def croix(x, y, nom, dx=8, dy=-8, couleur=ENCRE, ancre="start"):
    return (f'<path d="M{x-5} {y-5} L{x+5} {y+5} M{x-5} {y+5} L{x+5} {y-5}" stroke="{couleur}" stroke-width="2"/>'
            + txt(x + dx, y + dy, nom, ancre=ancre, couleur=couleur))


def codage(x1, y1, x2, y2, n=2, couleur=ROUGE):
    """n petits traits au milieu de [x1y1 x2y2], perpendiculaires (codage d'égalité)."""
    mx, my = (x1 + x2) / 2, (y1 + y2) / 2
    d = math.hypot(x2 - x1, y2 - y1)
    ux, uy = (x2 - x1) / d, (y2 - y1) / d
    px, py = -uy, ux
    out = ""
    for k in range(n):
        o = (k - (n - 1) / 2) * 5
        cx, cy = mx + ux * o, my + uy * o
        out += f'<path d="M{cx - px*7 + ux*3:.1f} {cy - py*7 + uy*3:.1f} L{cx + px*7 - ux*3:.1f} {cy + py*7 - uy*3:.1f}" stroke="{couleur}" stroke-width="2"/>'
    return out


def sym(o, p):
    return (2 * o[0] - p[0], 2 * o[1] - p[1])


FIGURES = []


def ecrire(nom, titre, fiche, contenu):
    (DOSSIER / f"{nom}.svg").write_text(contenu, encoding="utf-8")
    FIGURES.append({"nom": nom, "titre": titre, "fiche": fiche, "src": f"autres-matieres/svg/{nom}.svg"})


# ---------------------------------------------------------------- MATHS
def maths():
    # 1. Symétrique d'un point : O milieu de [AA'], codage, construction au compas
    A, O = (90, 200), (300, 200)
    A2 = sym(O, A)
    c = txt(300, 34, "Symétrique d'un point par rapport à un point", "t")
    c += f'<path d="M{A[0]} {A[1]} L{A2[0]} {A2[1]}" class="trait"/>'
    c += f'<path d="M505 156 A210 210 0 0 1 505 244" class="pointille"/>' + txt(490, 150, "arc de compas (rayon OA)", "p", ancre="end")
    c += codage(*A, *O, 2) + codage(*O, *A2, 2)
    c += croix(*A, "A", -6, -14, ancre="end") + croix(*O, "O", 0, -16, couleur=BLEU, ancre="middle") + croix(*A2, "A'", 6, -14)
    c += txt(300, 270, "O est le milieu du segment [AA'] : OA = OA' (même codage).")
    c += txt(300, 296, "Méthode : tracer la demi-droite [AO), puis reporter la longueur AO au compas à partir de O.", "p")
    ecrire("maths-symetrique-point", "Symétrique d'un point", "maths-1", svg(600, 320, c, "Symétrique d'un point"))

    # 2. Droite, segment, cercle et leurs symétriques
    c = txt(450, 32, "Symétriques d'une droite, d'un segment et d'un cercle par rapport à O", "t")
    # droite
    O = (150, 180); A, B = (80, 250), (120, 90)
    A2, B2 = sym(O, A), sym(O, B)
    def prolonge(p, q, k=0.35):
        return (p[0] - (q[0]-p[0])*k, p[1] - (q[1]-p[1])*k), (q[0] + (q[0]-p[0])*k, q[1] + (q[1]-p[1])*k)
    p1, p2 = prolonge(A, B); q1, q2 = prolonge(A2, B2)
    c += f'<path d="M{p1[0]:.0f} {p1[1]:.0f} L{p2[0]:.0f} {p2[1]:.0f}" class="trait"/><path d="M{q1[0]:.0f} {q1[1]:.0f} L{q2[0]:.0f} {q2[1]:.0f}" class="trait bleu"/>'
    c += f'<path d="M{A[0]} {A[1]} L{A2[0]} {A2[1]} M{B[0]} {B[1]} L{B2[0]} {B2[1]}" class="pointille"/>'
    c += croix(*A, "A", -10, 4, ancre="end") + croix(*B, "B", -10, 4, ancre="end") + croix(*A2, "A'", 10, 4, couleur=BLEU) + croix(*B2, "B'", 10, 4, couleur=BLEU) + croix(*O, "O", 0, 22, ancre="middle")
    c += txt(150, 312, "une droite parallèle", couleur=BLEU)
    # segment
    O = (450, 180); A, B = (380, 110), (420, 250)
    A2, B2 = sym(O, A), sym(O, B)
    c += f'<path d="M{A[0]} {A[1]} L{B[0]} {B[1]}" class="trait"/><path d="M{A2[0]} {A2[1]} L{B2[0]} {B2[1]}" class="trait bleu"/>'
    c += f'<path d="M{A[0]} {A[1]} L{A2[0]} {A2[1]} M{B[0]} {B[1]} L{B2[0]} {B2[1]}" class="pointille"/>'
    c += codage(*A, *B, 1, ENCRE) + codage(*A2, *B2, 1, BLEU)
    c += croix(*A, "A", -10, 0, ancre="end") + croix(*B, "B", -10, 10, ancre="end") + croix(*A2, "A'", 10, 10, couleur=BLEU) + croix(*B2, "B'", 10, 0, couleur=BLEU) + croix(*O, "O", 12, 18)
    c += txt(450, 312, "un segment parallèle de même longueur", couleur=BLEU)
    # cercle
    O = (750, 180); C, r = (705, 135), 42
    C2 = sym(O, C)
    c += f'<circle cx="{C[0]}" cy="{C[1]}" r="{r}" class="trait"/><circle cx="{C2[0]}" cy="{C2[1]}" r="{r}" class="trait bleu"/>'
    c += f'<path d="M{C[0]} {C[1]} L{C2[0]} {C2[1]}" class="pointille"/>'
    c += f'<path d="M{C[0]} {C[1]} L{C[0]+r} {C[1]}" class="fin"/><path d="M{C2[0]} {C2[1]} L{C2[0]+r} {C2[1]}" class="fin"/>'
    c += croix(*C, "C", -8, -8, ancre="end") + croix(*C2, "C'", 8, 18, couleur=BLEU) + croix(*O, "O", 10, -6)
    c += txt(750, 312, "un cercle de même rayon", couleur=BLEU)
    c += '<path d="M300 60 V300 M600 60 V300" stroke="#d9dce3" stroke-width="2"/>'
    ecrire("maths-symetriques-droite-segment-cercle", "Symétriques d'une droite, d'un segment, d'un cercle", "maths-1", svg(900, 330, c, "Symétriques d'une droite, d'un segment et d'un cercle"))

    # 3. Triangle sur quadrillage et son symétrique
    u, x0, y0 = 30, 60, 60
    grille = "".join(f'<path d="M{x0+i*u} {y0} V{y0+10*u}" class="fin"/>' for i in range(15)) + "".join(f'<path d="M{x0} {y0+j*u} H{x0+14*u}" class="fin"/>' for j in range(11))
    P = lambda i, j: (x0 + i * u, y0 + j * u)
    O = P(7, 5); A, B, C = P(4, 1), P(2, 3), P(6, 3)
    A2, B2, C2 = sym(O, A), sym(O, B), sym(O, C)
    pts = lambda *q: " ".join(f"{a},{b}" for a, b in q)
    c = txt(270, 36, "Exemple : le triangle ABC et son symétrique A'B'C' par rapport à O", "t")
    c += grille
    c += f'<polygon points="{pts(A,B,C)}" fill="rgba(31,38,51,.12)" class="trait"/><polygon points="{pts(A2,B2,C2)}" fill="rgba(47,111,219,.15)" class="trait bleu"/>'
    c += "".join(f'<path d="M{p[0]} {p[1]} L{q[0]} {q[1]}" class="pointille"/>' for p, q in [(A, A2), (B, B2), (C, C2)])
    c += croix(*A, "A", 0, -10, ancre="middle") + croix(*B, "B", -10, 4, ancre="end") + croix(*C, "C", 10, 4)
    c += croix(*A2, "A'", 0, 24, couleur=BLEU, ancre="middle") + croix(*B2, "B'", 10, 4, couleur=BLEU) + croix(*C2, "C'", -10, 4, couleur=BLEU, ancre="end")
    c += croix(*O, "O", 10, -8)
    c += txt(270, 400, "Même forme, mêmes longueurs, mêmes angles ; chaque côté est parallèle à son image.", "p")
    ecrire("maths-triangle-quadrillage", "Triangle et son symétrique sur quadrillage", "maths-1", svg(540, 420, c, "Triangle et son symétrique"))

    # 4. Figures usuelles : centre et axes de symétrie
    c = txt(450, 32, "Centre (O) et axes de symétrie des figures usuelles", "t")
    cases = [
        ("Rectangle", '<rect x="40" y="80" width="150" height="90" class="trait"/>', [(115, 60, 115, 190), (20, 125, 210, 125)], "2 axes, 1 centre"),
        ("Losange", '<polygon points="340,70 410,125 340,180 270,125" class="trait"/>', [(340, 55, 340, 195), (255, 125, 425, 125)], "2 axes, 1 centre"),
        ("Carré", '<rect x="510" y="70" width="110" height="110" class="trait"/>', [(565, 55, 565, 195), (495, 125, 635, 125), (500, 60, 630, 190), (630, 60, 500, 190)], "4 axes, 1 centre"),
        ("Cercle", '<circle cx="790" cy="125" r="58" class="trait"/>', [(790, 55, 790, 195), (720, 125, 860, 125), (740, 75, 840, 175), (840, 75, 740, 175)], "une infinité d'axes, 1 centre"),
    ]
    for i, (nom, forme, axes, info) in enumerate(cases):
        cx = [115, 340, 565, 790][i]
        c += forme + "".join(f'<path d="M{a} {b} L{x} {y}" class="pointille" style="stroke:{ROUGE}"/>' for a, b, x, y in axes)
        c += croix(cx, 125, "O", 8, 18, couleur=BLEU)
        c += txt(cx, 228, nom, "t") + txt(cx, 250, info, "p")
    c += txt(450, 286, "En rouge pointillé : les axes de symétrie. O : le centre de symétrie.", "p")
    ecrire("maths-figures-usuelles", "Centre et axes des figures usuelles", "maths-1", svg(900, 300, c, "Figures usuelles"))

    # 5. Frise : motif élémentaire, son symétrique par rapport à un axe, puis répétition
    def motif(x, y):
        return (f'<path d="M{x} {y} V{y-46} Q{x+34} {y-50} {x+40} {y-22}" fill="none" stroke="{ENCRE}" stroke-width="4" stroke-linecap="round"/>'
                f'<circle cx="{x+20}" cy="{y-12}" r="5" fill="{ENCRE}"/>')
    def miroir(ax, contenu):
        return f'<g transform="translate({2*ax} 0) scale(-1 1)">{contenu}</g>'
    c = txt(450, 32, "Frise : un motif reproduit dans une seule direction", "t")
    c += motif(50, 130) + txt(75, 160, "motif élémentaire", "p")
    x0, pas = 180, 120
    for i in range(6):
        x = x0 + i * pas
        ax = x + 55
        c += motif(x + 5, 130) + miroir(ax, motif(x + 5, 130))
        c += f'<path d="M{ax} 66 V146" class="pointille" style="stroke:{ROUGE}"/>'
        if i:
            c += f'<path d="M{x - 5} 66 V146" class="pointille" style="stroke:{BLEU}"/>'
    c += txt(450, 190, "Motif + son symétrique (axe rouge), répétés : les traits rouges et bleus sont des axes de symétrie de la frise.", "p")
    ecrire("maths-frise", "Frise et axes de symétrie", "maths-1", svg(900, 210, c, "Frise"))

    # 6. Droite graduée de −5 à 5, points A(2), B(−1), C(−5), D(5)
    x0, u, y = 70, 70, 120
    c = txt(450, 34, "Distance entre deux points sur une droite graduée", "t")
    c += f'<path d="M{x0-30} {y} H{x0+10*u+40}" class="trait"/><path d="M{x0+10*u+40} {y} l-12 -7 v14z" fill="{ENCRE}"/>'
    for k in range(11):
        c += f'<path d="M{x0+k*u} {y-8} V{y+8}" class="trait"/>' + txt(x0 + k * u, y + 30, str(k - 5).replace("-", "−"))
    for nom, v, col in [("C", -5, BLEU), ("B", -1, ROUGE), ("A", 2, ROUGE), ("D", 5, BLEU)]:
        c += f'<circle cx="{x0+(v+5)*u}" cy="{y}" r="6" fill="{col}"/>' + txt(x0 + (v + 5) * u, y - 18, nom, "t", couleur=col)
    xb, xa = x0 + 4 * u, x0 + 7 * u
    c += f'<path d="M{xb} {y+48} H{xa}" stroke="{ROUGE}" stroke-width="2" marker-start="url(#f)" marker-end="url(#f)"/>'
    c += '<defs><marker id="f" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="' + ROUGE + '"/></marker></defs>'
    c += txt((xb + xa) / 2, y + 70, "AB = 2 − (−1) = 3", couleur=ROUGE)
    c += txt(450, 226, "Distance = plus grande abscisse − plus petite abscisse (toujours positive).", "p")
    ecrire("maths-droite-graduee", "Droite graduée de −5 à 5", "maths-2", svg(900, 245, c, "Droite graduée"))


# ---------------------------------------------------------------- SVT
def svt():
    # 7. La pomme et ses éléments
    c = txt(300, 34, "Document 1 : ce que contient une pomme", "t")
    c += (f'<path d="M300 92 C250 60 170 80 172 160 C174 240 240 290 300 266 C360 290 426 240 428 160 C430 80 350 60 300 92 Z" '
          f'fill="#e4574c" stroke="#a93226" stroke-width="3"/>'
          f'<path d="M300 92 C302 70 306 58 316 46" stroke="#6b4a2b" stroke-width="5" fill="none" stroke-linecap="round"/>'
          f'<path d="M314 62 C340 40 372 46 380 56 C356 74 330 72 314 62 Z" fill="#59a14f"/>'
          f'<ellipse cx="250" cy="140" rx="18" ry="30" fill="#f3a39b" opacity=".7"/>')
    for (x, y, lx, nom, a) in [(240, 120, 70, "Glucides", "end"), (230, 200, 70, "Lipides", "end"), (360, 120, 530, "Protéines", "start"),
                               (370, 190, 530, "Vitamines", "start"), (330, 250, 530, "Minéraux", "start")]:
        c += f'<circle cx="{x}" cy="{y}" r="5" fill="{ENCRE}"/><path d="M{x} {y} L{lx + (10 if a == "end" else -10)} {y}" class="fin" style="stroke:{ENCRE}"/>' + txt(lx, y + 5, nom, ancre=a)
    c += txt(300, 310, "Les aliments apportent les nutriments dont l'organisme a besoin.", "p")
    ecrire("svt-pomme", "Ce que contient une pomme", "svt-3", svg(600, 330, c, "Pomme"))

    # 8. Appareil digestif (schéma simplifié à légender)
    c = txt(300, 32, "L'appareil digestif (schéma à légender)", "t")
    c += ('<path d="M222 130 C215 200 210 300 215 470" fill="none" stroke="#e3d5c3" stroke-width="170" stroke-linecap="round" opacity=".55"/>'  # silhouette
          '<ellipse cx="230" cy="78" rx="34" ry="22" fill="#f2b8b0" stroke="#b0605a" stroke-width="2"/>'  # bouche
          '<path d="M232 98 C236 150 238 190 244 222" fill="none" stroke="#c96f63" stroke-width="12" stroke-linecap="round"/>'  # oesophage
          '<path d="M244 222 C300 210 320 250 300 290 C285 318 240 314 230 296" fill="#f0a899" stroke="#a5483c" stroke-width="2.5"/>'  # estomac
          '<path d="M150 230 C150 196 236 204 236 236 C222 262 170 270 150 230Z" fill="#9c4a3a" opacity=".85"/>'  # foie
          '<path d="M246 316 C268 312 296 318 306 326" fill="none" stroke="#e9c46a" stroke-width="10" stroke-linecap="round"/>'  # pancréas
          '<path d="M160 330 H300 V462 H160 Z" fill="none" stroke="#c98d5e" stroke-width="16" stroke-linejoin="round"/>'  # gros intestin
          '<path d="M180 352 C210 340 240 372 270 352 C292 340 290 380 262 386 C232 392 206 376 186 392 C172 404 190 424 214 416 C240 408 262 424 282 414" fill="none" stroke="#e7a37c" stroke-width="11" stroke-linecap="round"/>'  # grêle
          '<path d="M160 462 C170 480 200 488 222 486 L222 520" fill="none" stroke="#c98d5e" stroke-width="14" stroke-linecap="round"/>'  # rectum
          '<circle cx="222" cy="528" r="6" fill="#7a3b2e"/>')
    lab = [(78, 230, "1"), (112, 240, "2"), (180, 300, "3"), (170, 210, "foie"), (322, 308, "pancréas"), (430, 380, "4"), (100, 400, "5"), (222, 498, "rectum"), (228, 532, "6")]
    lignes = [((264, 78), "1"), ((240, 160), "2"), ((300, 260), "3"), ((270, 352), "4"), ((308, 440), "5"), ((228, 528), "6")]
    for (x, y), n in lignes:
        ty = y
        c += f'<path d="M{x} {y} L460 {ty}" class="fin" style="stroke:{ENCRE}"/>' + f'<rect x="460" y="{ty-14}" width="120" height="26" rx="6" fill="#fff" stroke="{GRIS}"/>' + txt(472, ty + 4, n + ". ……………", ancre="start")
    c += txt(144, 236, "foie", "p", ancre="end") + txt(316, 342, "pancréas", "p", ancre="start") + txt(196, 512, "rectum", "p", ancre="end")
    c += txt(300, 572, "À légender : bouche, œsophage, estomac, intestin grêle, gros intestin, anus.", "p")
    ecrire("svt-appareil-digestif", "Appareil digestif à légender", "svt-3", svg(600, 590, c, "Appareil digestif"))
    _ = lab

    # 9. Expérience de Réaumur
    c = txt(400, 32, "Document 1 : l'expérience de Réaumur", "t")
    tube = lambda x, y, viande: (f'<rect x="{x}" y="{y}" width="56" height="30" rx="4" fill="#d9dde4" stroke="{ENCRE}" stroke-width="2"/>'
                                 f'<path d="M{x+4} {y+6} H{x+52} M{x+4} {y+24} H{x+52}" class="fin"/>'
                                 + (f'<ellipse cx="{x+28}" cy="{y+15}" rx="{viande}" ry="{min(9, viande)}" fill="#b5413a"/>' if viande else ""))
    c += tube(60, 140, 18) + txt(88, 200, "tube en fer blanc", "p") + txt(88, 216, "+ morceau de viande", "p")
    c += f'<path d="M140 155 H250" class="trait"/><path d="M250 155 l-10 -6 v12z" fill="{ENCRE}"/>' + txt(195, 140, "avalé", "p")
    # buse (silhouette simple)
    c += (f'<path d="M300 210 C300 150 330 110 380 100 C400 96 420 104 428 118 L452 124 L430 132 C440 170 420 220 380 240 L360 300 L346 300 L352 244 C330 240 304 230 300 210Z" fill="#7b5a43" stroke="{ENCRE}" stroke-width="2"/>'
          f'<circle cx="414" cy="114" r="3.5" fill="#fff"/><path d="M330 170 C350 196 380 206 404 196" fill="none" stroke="#5a3f2e" stroke-width="3"/>')
    c += txt(380, 330, "une buse (oiseau)", "p")
    c += f'<path d="M470 155 H580" class="trait"/><path d="M580 155 l-10 -6 v12z" fill="{ENCRE}"/>' + txt(525, 140, "rejeté 12 à 24 h après", "p")
    c += tube(620, 140, 7) + txt(648, 200, "tube intact", "p") + txt(648, 216, "presque plus de viande", "p", couleur=ROUGE)
    c += txt(400, 370, "Le tube protège la viande des actions mécaniques : sa disparition montre une action chimique.", "p")
    ecrire("svt-reaumur", "Expérience de Réaumur", "svt-4", svg(800, 390, c, "Expérience de Réaumur"))

    # 10. Expérience de Spallanzani : tubes A et B
    def tube_essai(x, y, liquide, contenu):
        return (f'<path d="M{x} {y} V{y+120} a22 22 0 0 0 44 0 V{y}" fill="#ffffff" stroke="{ENCRE}" stroke-width="2"/>'
                f'<path d="M{x+2} {y+40} V{y+120} a20 20 0 0 0 40 0 V{y+40} Z" fill="{liquide}" opacity=".55"/>' + contenu)
    viande = lambda x, y: f'<ellipse cx="{x}" cy="{y}" rx="11" ry="20" fill="#9e3a33"/>'
    miettes = lambda x, y: "".join(f'<circle cx="{x+dx}" cy="{y+dy}" r="{r}" fill="#9e3a33"/>' for dx, dy, r in [(-6, -10, 3), (5, 0, 2.5), (-2, 12, 2), (7, 18, 3), (-8, 22, 1.8)])
    c = txt(400, 32, "Document 2 : action du suc gastrique sur la viande (37 °C)", "t")
    c += txt(200, 64, "A", "t") + txt(600, 64, "B", "t")
    c += tube_essai(80, 80, "#cfe3f7", viande(102, 180)) + tube_essai(280, 80, "#cfe3f7", viande(302, 180))
    c += f'<path d="M140 160 H262" class="trait"/><path d="M262 160 l-10 -6 v12z" fill="{ENCRE}"/>' + txt(200, 150, "4 h plus tard", "p")
    c += txt(102, 252, "viande + eau", "p") + txt(302, 252, "pas de changement", "p", couleur=ROUGE)
    c += '<path d="M400 60 V270" stroke="#d9dde4" stroke-width="3"/>'
    c += tube_essai(480, 80, "#f6e7a6", viande(502, 180)) + tube_essai(680, 80, "#f6e7a6", miettes(702, 170))
    c += f'<path d="M540 160 H662" class="trait"/><path d="M662 160 l-10 -6 v12z" fill="{ENCRE}"/>' + txt(600, 150, "4 h plus tard", "p")
    c += txt(502, 252, "viande + eau", "p") + txt(502, 268, "+ suc gastrique", "p", couleur=ROUGE) + txt(702, 252, "changement d'aspect", "p", couleur=ROUGE)
    c += txt(400, 300, "Facteur variable : la présence de suc gastrique (tout le reste est identique).", "p")
    ecrire("svt-spallanzani", "Expérience de Spallanzani", "svt-4", svg(800, 320, c, "Expérience de Spallanzani"))

    # 11. Document 3 : aspect des aliments le long du tube digestif
    c = txt(400, 32, "Document 3 : aspect des aliments à plusieurs endroits du tube digestif", "t")
    zones = [("bouche", "morceaux broyés"), ("estomac", "bouillie molle"), ("intestin grêle", "presque liquide"), ("gros intestin", "crottes (excréments)")]
    for i, (nom, aspect) in enumerate(zones):
        cx = 110 + i * 193
        c += f'<circle cx="{cx}" cy="140" r="70" fill="#eef0e6" stroke="{GRIS}" stroke-width="2"/>'
        if i == 0:
            c += "".join(f'<path d="M{cx-48+(k*37)%92} {98+(k*23)%80} l{14+(k%3)*4} {(-1)**k*8}" stroke="#5f7b3a" stroke-width="5" stroke-linecap="round"/>' for k in range(16))
        elif i == 1:
            c += f'<path d="M{cx-45} 140 C{cx-30} 90 {cx+40} 90 {cx+45} 130 C{cx+50} 180 {cx-20} 200 {cx-45} 140Z" fill="#7e8a4c" opacity=".75"/>' + "".join(f'<circle cx="{cx-30+(k*19)%60}" cy="{110+(k*13)%60}" r="4" fill="#5c6838"/>' for k in range(9))
        elif i == 2:
            c += f'<circle cx="{cx}" cy="140" r="58" fill="url(#liq)"/>'
        else:
            c += "".join(f'<circle cx="{cx-40+(k%4)*27}" cy="{100+(k//4)*28}" r="11" fill="#6a5034"/>' for k in range(12))
        c += txt(cx, 238, nom, "t") + txt(cx, 258, aspect, "p")
    c = c.replace(STYLE, STYLE)
    c = '<defs><radialGradient id="liq"><stop offset="0" stop-color="#7d7a5a"/><stop offset="1" stop-color="#c9c6a4"/></radialGradient></defs>' + c
    c += txt(400, 296, "La transformation se fait étape par étape, le long du tube digestif.", "p")
    ecrire("svt-aspect-aliments", "Aspect des aliments le long du tube digestif", "svt-4", svg(800, 316, c, "Document 3"))

    # 12. TP : tubes 1 et 2, eau iodée et bandelettes, début / fin
    def tube_tp(x, y, couleur, label):
        return (f'<path d="M{x} {y} V{y+100} a18 18 0 0 0 36 0 V{y}" fill="#fff" stroke="{ENCRE}" stroke-width="2"/>'
                f'<path d="M{x+2} {y+30} V{y+100} a16 16 0 0 0 32 0 V{y+30}Z" fill="{couleur}"/>' + txt(x + 18, y + 142, label, "p"))
    band = lambda x, y, col: f'<rect x="{x}" y="{y}" width="12" height="60" rx="2" fill="#fff" stroke="{ENCRE}"/><rect x="{x+1}" y="{y+44}" width="10" height="15" fill="{col}"/>'
    JA, VE, NO, JO = "#f2d14b", "#46b06a", "#1e2440", "#e9a84a"
    c = txt(450, 32, "TP : digestion de l'amidon du pain par l'amylase (37 °C, 20 min)", "t")
    c += txt(225, 66, "Début de l'expérience", "t") + txt(675, 66, "Fin (après 20 min)", "t")
    c += '<path d="M450 50 V330" stroke="#d9dde4" stroke-width="3"/>'
    for (bx, cols) in [(40, (NO, NO, JA, JA)), (490, (NO, JO, JA, VE))]:
        c += tube_tp(bx + 20, 90, cols[0], "tube 1") + tube_tp(bx + 90, 90, cols[1], "tube 2")
        c += band(bx + 240, 110, cols[2]) + band(bx + 290, 110, cols[3])
        c += txt(bx + 73, 270, "eau iodée", "p") + txt(bx + 271, 270, "bandelettes", "p") + txt(bx + 252, 194, "1", "p") + txt(bx + 302, 194, "2", "p")
    c += txt(225, 300, "tubes 1 et 2 : bleu-noir → amidon présent", "p") + txt(225, 318, "bandelettes jaunes → pas de glucose", "p")
    c += txt(675, 300, "tube 1 : bleu-noir (amidon) ; tube 2 : jaune-orangé (plus d'amidon)", "p") + txt(675, 318, "bandelette 2 verte → glucose apparu", "p", couleur=VERT)
    c += txt(450, 356, "Tube 1 : pain + eau (témoin). Tube 2 : pain + eau + amylase. Seule différence : l'amylase.", "p")
    ecrire("svt-tp-amidon-glucose", "TP : amidon, eau iodée et bandelettes", "svt-6", svg(900, 380, c, "TP amidon glucose"))

    # 13. Représentation simplifiée : l'enzyme coupe l'amidon en glucose
    hexa = lambda x, y, col: f'<polygon points="{" ".join(f"{x+16*math.cos(math.pi/3*k+math.pi/6):.1f},{y+16*math.sin(math.pi/3*k+math.pi/6):.1f}" for k in range(6))}" fill="{col}" stroke="{ENCRE}" stroke-width="1.5"/>'
    c = txt(400, 32, "L'amylase (une enzyme) coupe l'amidon en glucose", "t")
    for k in range(7):
        c += hexa(60 + k * 34, 120, "#c9ced8")
        if k:
            c += f'<path d="M{43 + k*34} 120 h0" />'
    c += txt(162, 170, "amidon : molécule trop grosse", "p") + txt(162, 186, "pour être absorbée", "p")
    c += f'<path d="M330 120 H440" class="trait"/><path d="M440 120 l-10 -6 v12z" fill="{ENCRE}"/>'
    c += (f'<g transform="translate(372 88)"><circle cx="0" cy="0" r="7" fill="none" stroke="{ROUGE}" stroke-width="2.5"/><circle cx="16" cy="0" r="7" fill="none" stroke="{ROUGE}" stroke-width="2.5"/>'
          f'<path d="M4 -6 L22 -24 M12 -6 L-6 -24" stroke="{ROUGE}" stroke-width="2.5"/></g>') + txt(385, 150, "amylase", couleur=ROUGE)
    for k in range(7):
        c += hexa(480 + (k % 4) * 60 + (30 if k > 3 else 0), 100 + (k // 4) * 50, "#9fd8b0")
    c += txt(600, 186, "glucose : petites molécules qui passent dans le sang", "p")
    ecrire("svt-amylase", "L'amylase coupe l'amidon en glucose", "svt-6", svg(800, 210, c, "Amylase"))

    # 14. Villosité : passage des nutriments dans le sang
    c = txt(400, 32, "Une villosité de l'intestin grêle : l'absorption des nutriments", "t")
    c += '<rect x="40" y="60" width="720" height="290" rx="10" fill="#fdf3e7" stroke="#e6cfae"/>'
    c += (f'<path d="M140 350 C140 240 250 90 400 90 C550 90 660 240 660 350" fill="#f4b7a6" stroke="#c0675a" stroke-width="3"/>'
          f'<path d="M180 350 C180 260 270 128 400 128 C530 128 620 260 620 350" fill="#f9d4c8" stroke="#d98a7c" stroke-width="2" stroke-dasharray="4 4"/>')
    c += f'<path d="M300 350 C300 230 340 175 400 175 C460 175 500 230 500 350" fill="none" stroke="{BLEU}" stroke-width="7"/>'
    c += f'<path d="M500 350 C500 230 460 175 400 175" fill="none" stroke="{ROUGE}" stroke-width="7"/>'
    for (xg, xd, y) in [(326, 474, 230), (311, 489, 270), (304, 496, 310)]:
        c += f'<path d="M{xg} {y} Q400 {y-24} {xd} {y}" fill="none" stroke="#a5483c" stroke-width="2.5"/>'
    for (x, y) in [(110, 120), (160, 90), (650, 110), (700, 160), (90, 200), (720, 230), (250, 70), (560, 72)]:
        c += f'<circle cx="{x}" cy="{y}" r="6" fill="{VERT}"/>'
    for (x1, y1, x2, y2) in [(190, 110, 250, 170), (620, 120, 560, 180), (120, 230, 200, 260)]:
        c += f'<path d="M{x1} {y1} L{x2} {y2}" stroke="{VERT}" stroke-width="2.5" marker-end="url(#fv)"/>'
    c += f'<defs><marker id="fv" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="{VERT}"/></marker></defs>'
    c += txt(60, 82, "cavité intestinale (nutriments)", "p", ancre="start", couleur=VERT)
    c += txt(400, 112, "paroi très fine", "p") + txt(400, 255, "capillaires", "p", couleur="#a5483c")
    c += txt(290, 340, "sang entrant", "p", ancre="end", couleur=BLEU) + txt(512, 340, "sang sortant riche en nutriments", "p", ancre="start", couleur=ROUGE)
    c += txt(400, 376, "Amidon → glucose ; protéines → acides aminés ; lipides → acides gras : ces nutriments passent dans le sang.", "p")
    ecrire("svt-villosite", "Villosité : passage des nutriments dans le sang", "svt-9", svg(800, 395, c, "Villosité"))

    # 15. Modélisation : carton lisse / carton avec accordéon
    c = txt(400, 32, "Modélisation : pourquoi les replis augmentent la surface", "t")
    c += f'<circle cx="200" cy="160" r="80" fill="#e8d2b0" stroke="#9c7a4e" stroke-width="10"/><circle cx="200" cy="160" r="66" fill="{PAPIER}"/>'
    zig = " ".join(f"{600 + 66*math.cos(2*math.pi*k/48)*(0.62 if k % 2 else 1):.1f},{160 + 66*math.sin(2*math.pi*k/48)*(0.62 if k % 2 else 1):.1f}" for k in range(48))
    c += f'<circle cx="600" cy="160" r="80" fill="#e8d2b0" stroke="#9c7a4e" stroke-width="10"/><circle cx="600" cy="160" r="66" fill="{PAPIER}"/><polygon points="{zig}" fill="#fff" stroke="{BLEU}" stroke-width="2"/>'
    c += txt(200, 270, "carton lisse : 114 cm²", "t") + txt(600, 270, "carton + feuille en accordéon : 294,5 cm²", "t", couleur=BLEU)
    c += txt(400, 304, "294,5 cm² > 114 cm² : les replis (villosités) multiplient la surface d'échange par environ 2,6.", "p")
    c += txt(400, 324, "L'intestin grêle mesure 5 à 7 m : replié, il tient dans l'abdomen.", "p")
    ecrire("svt-modelisation-intestin", "Modélisation de l'intestin grêle", "svt-8", svg(800, 345, c, "Modélisation"))


# ---------------------------------------------------------------- LATIN
def latin():
    # 16. Une place de Rome (remplace la case de bande dessinée, sous droits)
    c = txt(400, 32, "Une rue de Rome : templa, statuae, via", "t")
    c += '<rect x="20" y="50" width="760" height="300" fill="#dbe9f6"/><rect x="20" y="300" width="760" height="50" fill="#d9c7a3"/>'
    c += '<path d="M260 350 L360 230 H440 L540 350Z" fill="#c8b38c"/>' + txt(400, 340, "via (la rue)", "p")
    def temple(x, y, l, h):
        cols = "".join(f'<rect x="{x + 8 + k*(l-16)/5:.0f}" y="{y}" width="{(l-16)/10:.0f}" height="{h}" fill="#f6f1e4" stroke="#8d8270"/>' for k in range(6))
        return (f'<polygon points="{x-6},{y} {x+l/2},{y-h*0.45} {x+l+6},{y}" fill="#efe6d2" stroke="#8d8270" stroke-width="2"/>'
                f'<rect x="{x-6}" y="{y}" width="{l+12}" height="10" fill="#e6dcc5" stroke="#8d8270"/>' + cols.replace(f'y="{y}"', f'y="{y+10}"')
                + f'<rect x="{x-12}" y="{y+h+10}" width="{l+24}" height="12" fill="#d8ccb0" stroke="#8d8270"/>')
    c += temple(50, 150, 170, 140) + temple(580, 170, 170, 120) + temple(330, 120, 140, 100)
    def statue(x, y):
        return (f'<rect x="{x-14}" y="{y+70}" width="28" height="22" fill="#b9b9b9" stroke="#777"/>'
                f'<circle cx="{x}" cy="{y}" r="9" fill="#a9b3a6"/><path d="M{x} {y+9} V{y+48} M{x} {y+20} L{x-14} {y+36} M{x} {y+20} L{x+12} {y+8} M{x} {y+48} L{x-8} {y+70} M{x} {y+48} L{x+8} {y+70}" stroke="#8f9a8c" stroke-width="7" stroke-linecap="round"/>')
    c += statue(250, 210) + statue(550, 210)
    c += txt(135, 80, "templum", "p") + txt(400, 58, "templum magnum", "p") + txt(665, 108, "templum", "p") + txt(250, 202, "statua", "p") + txt(550, 202, "statua", "p")
    c += txt(400, 374, "Templa multa sunt. Via magna est. Statuae deorum novae sunt.", "p")
    ecrire("latin-rome", "Une rue de Rome (templa, statuae, via)", "latin-10", svg(800, 390, c, "Une rue de Rome"))

    # 17. Tableau de déclinaison de equus
    lignes = [("Nominatif", "equus", "equi"), ("Vocatif", "eque", "equi"), ("Accusatif", "equum", "equos"), ("Génitif", "equi", "equorum"),
              ("Datif", "equo", "equis"), ("Ablatif", "equo", "equis")]
    c = txt(300, 32, "equus, i, m. : le cheval (2e déclinaison)", "t")
    c += f'<rect x="60" y="50" width="480" height="34" fill="#e8ecf5"/>' + txt(140, 72, "Cas", "t") + txt(310, 72, "Singulier", "t") + txt(460, 72, "Pluriel", "t")
    for k, (cas, s, p) in enumerate(lignes):
        y = 84 + k * 34
        c += f'<rect x="60" y="{y}" width="480" height="34" fill="{"#fff" if k % 2 else PAPIER}" stroke="#e2e5ec"/>'
        fin = lambda m, col: "equ" + f'<tspan style="fill:{col};font-weight:700">{m[3:]}</tspan>'
        c += txt(140, y + 22, cas) + txt(310, y + 22, fin(s, ROUGE)) + txt(460, y + 22, fin(p, BLEU))
    c += txt(300, 312, "Radical equ- + terminaison. equorum (génitif pluriel) était l'intrus de la liste au singulier.", "p")
    ecrire("latin-equus", "Déclinaison de equus", "latin-10", svg(600, 330, c, "Déclinaison de equus"))


def main():
    DOSSIER.mkdir(parents=True, exist_ok=True)
    maths(); svt(); latin()
    (RACINE / "autres-matieres-figures.js").write_text(
        "// Version : 1.0 — généré par outils/autres-matieres-svg.py (ne pas modifier à la main)\n"
        "// Schémas SVG redessinés d'après les fiches (aucune photo publiée).\n"
        "window.AUTRES_MATIERES_FIGURES = " + json.dumps(FIGURES, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    print(len(FIGURES), "SVG écrits dans", DOSSIER)


if __name__ == "__main__":
    main()
