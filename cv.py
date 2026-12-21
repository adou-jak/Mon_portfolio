"""Génère deux CV de synthèse dans cv-generes, à côté du script.
Installation sous Windows : py -m pip install reportlab
Exécution : py cv.py
"""
from pathlib import Path
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import simpleSplit
from reportlab.pdfgen import canvas

NAME = "KANGA Adou Jésus"
EMAIL = "jesusadou@outlook.com"
GITHUB = "github.com/adou-jak"
PHONES = ("+240 222 740 891", "+225 07 78 41 62 67")
OUTPUT = Path(__file__).resolve().parent / "cv-generes"
W, H = A4
LEFT = 40
NAVY, BLUE, TEXT = "#091C36", "#105AB3", "#253B52"


def generate(lang, path):
    def tr(fr, en):
        return fr if lang == "fr" else en

    pdf = canvas.Canvas(str(path), pagesize=A4)
    pdf.setTitle(f"{NAME} | CV | {lang.upper()}")
    pdf.setAuthor(NAME)
    pdf.setFillColor(HexColor(NAVY))
    pdf.rect(0, H - 146, W, 146, stroke=0, fill=1)
    y = H - 44

    def line(value, size=11.5, bold=False, color=TEXT, gap=5):
        nonlocal y
        font = "Helvetica-Bold" if bold else "Helvetica"
        pdf.setFont(font, size)
        pdf.setFillColor(HexColor(color))
        for row in simpleSplit(value, font, size, W - 2 * LEFT):
            if y < 30:
                raise ValueError("Texte trop long pour une page A4.")
            pdf.drawString(LEFT, y, row)
            y -= size + 5
        y -= gap

    def section(title):
        nonlocal y
        y -= 17
        pdf.setFillColor(HexColor("#EF792E"))
        pdf.rect(LEFT - 13, y - 1, 3, 11, fill=1, stroke=0)
        line(title.upper(), 12, True, BLUE, 7)

    line(NAME, 28, True, "#FFFFFF", 0)
    line(tr("Informaticien | Systèmes et réseaux | Stratégie digitale",
            "IT Specialist | Systems and Networks | Digital Strategy"),
         14, True, "#72E5FF", 6)
    line("Malabo   /   " + tr("Mobilité internationale et télétravail",
                              "International mobility and remote work"),
         10.5, color="#FFFFFF", gap=3)
    line("   |   ".join((EMAIL, *PHONES, GITHUB)), 10, color="#FFFFFF")
    y = H - 164
    section(tr("Expériences professionnelles", "Professional experience"))
    line(tr("Informaticien et assistant de direction", "IT Specialist and Executive Assistant"),
         13, True, NAVY, 2)
    line(tr("Ambassade de Côte d’Ivoire en Guinée équatoriale, Malabo · Depuis novembre 2026",
            "Embassy of Côte d’Ivoire in Equatorial Guinea, Malabo · Since November 2026"),
         10.5, True, BLUE)
    line(tr("J’assure le support aux utilisateurs, le diagnostic des incidents et la maintenance du parc informatique. Je contribue à l’amélioration du réseau et rédige les rapports techniques.",
            "I support users, troubleshoot incidents and maintain IT equipment. I contribute to network improvements and write technical reports."), gap=15)
    line("STRUCTURA CONSEIL & CITOTRAD", 12, True, NAVY, 2)
    line(tr("Communication digitale et développement commercial · Juin à août 2026",
            "Digital Communication and Business Development · June to August 2026"),
         10.5, True, BLUE)
    line(tr("Stratégie de contenu, gestion de la présence en ligne, prospection et développement de partenariats.",
            "Content strategy, online presence management, prospecting and partnership development."), gap=15)
    line(tr("Social Media Manager Senior", "Senior Social Media Manager"), 12, True, NAVY, 2)
    line(tr("REVCO · Novembre 2025 à janvier 2026   |   JJK Consulting · Octobre 2025",
            "REVCO · November 2025 to January 2026   |   JJK Consulting · October 2025"),
         10.5, True, BLUE)
    line(tr("Planification éditoriale, création de contenus et gestion des réseaux sociaux.",
            "Editorial planning, content creation and social media management."), gap=15)
    line(tr("Autres expériences en informatique", "Additional IT experience"), 12, True, NAVY, 2)
    line(tr("Goethe-Institut (assistant IT), Huawei (stage informatique) et Orange Bank (support IT).",
            "Goethe-Institut (IT assistant), Huawei (IT internship) and Orange Bank (IT support)."))
    section(tr("Entrepreneuriat", "Entrepreneurship"))
    line("Holy Groupe Digital & Print", 12, True, NAVY, 2)
    line(tr("Création de sites web, communication digitale, conception graphique et impression.",
            "Website development, digital communication, graphic design and printing."))
    section(tr("Domaines techniques", "Technical skills"))
    line("Windows, Linux, TCP/IP, VLAN, Cisco Packet Tracer, Python, PowerShell, Git, HTML, CSS, JavaScript.")
    section(tr("Parcours académique et formation continue", "Education and training"))
    line(tr("Master 2 en réseaux et infrastructures de télécommunications (en cours)",
            "Master’s in Networks and Telecommunications Infrastructure (second year in progress)"),
         11, True, NAVY)
    line(tr("Licence en sciences informatiques", "Bachelor’s degree in Computer Science"), 11, True, NAVY)
    line(tr("Cisco Networking Academy (réseaux) et Python Essentials 1.",
            "Cisco Networking Academy (networking) and Python Essentials 1."))
    line(tr("Préparation aux certifications Cisco CCNA et PCEP en cours.",
            "Preparing for Cisco CCNA and PCEP certifications."))
    pdf.save()


def main():
    OUTPUT.mkdir(exist_ok=True)
    for lang in ("fr", "en"):
        path = OUTPUT / f"CV-Adou-JAK-{lang}.pdf"
        generate(lang, path)
        print(path)


if __name__ == "__main__":
    main()
