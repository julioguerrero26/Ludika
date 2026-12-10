from __future__ import annotations

from pathlib import Path
from typing import Iterable, Sequence

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    BaseDocTemplate,
    Flowable,
    Frame,
    Image,
    KeepTogether,
    ListFlowable,
    ListItem,
    PageBreak,
    PageTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
)


ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "output" / "pdf" / "Ludika_Manual_de_Usuario.pdf"
LOGO = ROOT / "frontend" / "public" / "images" / "ludika-logo.png"


# Paleta tomada de la interfaz actual de Ludika.
GREEN = colors.HexColor("#176B55")
PLUM = colors.HexColor("#17483D")
NIGHT = colors.HexColor("#202A24")
CREAM = colors.HexColor("#F8F1E2")
ROSE = colors.HexColor("#F5E9D2")
TERRACOTTA = colors.HexColor("#C66A45")
LINE = colors.HexColor("#E7D9BD")
INK = colors.HexColor("#28332D")
MUTED = colors.HexColor("#65736B")
PALE_GREEN = colors.HexColor("#E9F2ED")
PALE_BLUE = colors.HexColor("#E8F0F2")
PALE_GOLD = colors.HexColor("#FFF3D6")
PALE_RED = colors.HexColor("#FCE9E5")
WHITE = colors.white


def register_fonts() -> None:
    candidates = [
        ("LudikaSans", "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"),
        ("LudikaSans-Bold", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"),
        ("LudikaSansCondensed", "/usr/share/fonts/truetype/dejavu/DejaVuSansCondensed.ttf"),
        ("LudikaSansCondensed-Bold", "/usr/share/fonts/truetype/dejavu/DejaVuSansCondensed-Bold.ttf"),
    ]
    for name, path in candidates:
        if Path(path).exists():
            pdfmetrics.registerFont(TTFont(name, path))


register_fonts()
BODY_FONT = "LudikaSans" if "LudikaSans" in pdfmetrics.getRegisteredFontNames() else "Helvetica"
BOLD_FONT = "LudikaSans-Bold" if "LudikaSans-Bold" in pdfmetrics.getRegisteredFontNames() else "Helvetica-Bold"
COND_FONT = "LudikaSansCondensed" if "LudikaSansCondensed" in pdfmetrics.getRegisteredFontNames() else BODY_FONT
COND_BOLD = "LudikaSansCondensed-Bold" if "LudikaSansCondensed-Bold" in pdfmetrics.getRegisteredFontNames() else BOLD_FONT


styles = getSampleStyleSheet()
styles.add(ParagraphStyle(
    name="CoverKicker", fontName=BOLD_FONT, fontSize=9, leading=12, textColor=TERRACOTTA,
    tracking=1.4, alignment=TA_CENTER, spaceAfter=10,
))
styles.add(ParagraphStyle(
    name="CoverTitle", fontName=COND_BOLD, fontSize=31, leading=35, textColor=NIGHT,
    alignment=TA_CENTER, spaceAfter=10,
))
styles.add(ParagraphStyle(
    name="CoverSub", fontName=BODY_FONT, fontSize=12.5, leading=18, textColor=PLUM,
    alignment=TA_CENTER, spaceAfter=14,
))
styles.add(ParagraphStyle(
    name="H1Ludika", fontName=COND_BOLD, fontSize=22, leading=26, textColor=NIGHT,
    spaceBefore=0, spaceAfter=7,
))
styles.add(ParagraphStyle(
    name="H2Ludika", fontName=COND_BOLD, fontSize=14.5, leading=18, textColor=PLUM,
    spaceBefore=8, spaceAfter=5,
))
styles.add(ParagraphStyle(
    name="H3Ludika", fontName=BOLD_FONT, fontSize=10.5, leading=14, textColor=GREEN,
    spaceBefore=5, spaceAfter=3,
))
styles.add(ParagraphStyle(
    name="BodyLudika", fontName=BODY_FONT, fontSize=9.25, leading=13.2, textColor=INK,
    spaceAfter=5,
))
styles.add(ParagraphStyle(
    name="SmallLudika", fontName=BODY_FONT, fontSize=7.7, leading=10.3, textColor=MUTED,
    spaceAfter=3,
))
styles.add(ParagraphStyle(
    name="TinyLudika", fontName=BODY_FONT, fontSize=6.8, leading=8.5, textColor=MUTED,
))
styles.add(ParagraphStyle(
    name="TableHead", fontName=BOLD_FONT, fontSize=7.6, leading=9.5, textColor=WHITE,
))
styles.add(ParagraphStyle(
    name="TableCell", fontName=BODY_FONT, fontSize=7.55, leading=10.2, textColor=INK,
))
styles.add(ParagraphStyle(
    name="TableCellBold", fontName=BOLD_FONT, fontSize=7.55, leading=10.2, textColor=PLUM,
))
styles.add(ParagraphStyle(
    name="CalloutTitle", fontName=BOLD_FONT, fontSize=8.8, leading=11, textColor=PLUM,
))
styles.add(ParagraphStyle(
    name="CalloutBody", fontName=BODY_FONT, fontSize=8.2, leading=11.4, textColor=INK,
))
styles.add(ParagraphStyle(
    name="StepNum", fontName=COND_BOLD, fontSize=13, leading=15, textColor=WHITE, alignment=TA_CENTER,
))
styles.add(ParagraphStyle(
    name="StepTitle", fontName=BOLD_FONT, fontSize=8.8, leading=11, textColor=PLUM,
))
styles.add(ParagraphStyle(
    name="StepBody", fontName=BODY_FONT, fontSize=7.9, leading=10.4, textColor=INK,
))
styles.add(ParagraphStyle(
    name="NavLabel", fontName=BOLD_FONT, fontSize=7.2, leading=8.5, textColor=WHITE, alignment=TA_CENTER,
))
styles.add(ParagraphStyle(
    name="MockTitle", fontName=COND_BOLD, fontSize=14, leading=16, textColor=NIGHT,
))
styles.add(ParagraphStyle(
    name="MockBody", fontName=BODY_FONT, fontSize=7.5, leading=9.5, textColor=INK,
))
styles.add(ParagraphStyle(
    name="MockTiny", fontName=BODY_FONT, fontSize=6.2, leading=8, textColor=MUTED,
))
styles.add(ParagraphStyle(
    name="Quote", fontName=COND_BOLD, fontSize=13, leading=17, textColor=PLUM, alignment=TA_CENTER,
))


def P(text: str, style: str = "BodyLudika") -> Paragraph:
    return Paragraph(text, styles[style])


def bullet_list(items: Iterable[str], level: int = 0, style: str = "BodyLudika", bullet_color=GREEN):
    return ListFlowable(
        [ListItem(P(item, style), leftIndent=3) for item in items],
        bulletType="bullet", start="circle", leftIndent=14 + level * 8,
        bulletFontName=BOLD_FONT, bulletFontSize=5.5, bulletColor=bullet_color,
        bulletOffsetY=1,
    )


class Rule(Flowable):
    def __init__(self, width: float, color=LINE, thickness=0.7, space_before=2, space_after=5):
        super().__init__()
        self.width = width
        self.color = color
        self.thickness = thickness
        self.space_before = space_before
        self.space_after = space_after
        self.height = space_before + thickness + space_after

    def draw(self):
        self.canv.setStrokeColor(self.color)
        self.canv.setLineWidth(self.thickness)
        self.canv.line(0, self.space_after, self.width, self.space_after)


class Band(Flowable):
    def __init__(self, width: float, height: float = 8, colors_list: Sequence = (GREEN, TERRACOTTA, ROSE, GREEN)):
        super().__init__()
        self.width, self.height, self.colors_list = width, height, colors_list

    def draw(self):
        seg = self.width / len(self.colors_list)
        for i, col in enumerate(self.colors_list):
            self.canv.setFillColor(col)
            self.canv.rect(i * seg, 0, seg + 0.5, self.height, stroke=0, fill=1)


class Dot(Flowable):
    def __init__(self, color=GREEN, size=6):
        super().__init__()
        self.color, self.size = color, size
        self.width = size
        self.height = size

    def draw(self):
        self.canv.setFillColor(self.color)
        self.canv.circle(self.size / 2, self.size / 2, self.size / 2, stroke=0, fill=1)


def callout(title: str, body: str, bg=PALE_GREEN, accent=GREEN, width=170 * mm):
    inner = [[P(title, "CalloutTitle")], [P(body, "CalloutBody")]]
    tbl = Table(inner, colWidths=[width - 12 * mm])
    tbl.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), bg),
        ("BOX", (0, 0), (-1, -1), 0.8, LINE),
        ("LINEBEFORE", (0, 0), (0, -1), 4, accent),
        ("LEFTPADDING", (0, 0), (-1, -1), 8),
        ("RIGHTPADDING", (0, 0), (-1, -1), 8),
        ("TOPPADDING", (0, 0), (-1, 0), 7),
        ("BOTTOMPADDING", (0, 0), (-1, 0), 2),
        ("TOPPADDING", (0, 1), (-1, 1), 1),
        ("BOTTOMPADDING", (0, 1), (-1, 1), 7),
    ]))
    return tbl


def step_table(steps: Sequence[tuple[str, str]], width=170 * mm):
    rows = []
    for idx, (title, body) in enumerate(steps, 1):
        n = Table([[P(str(idx), "StepNum")]], colWidths=[9 * mm], rowHeights=[9 * mm])
        n.setStyle(TableStyle([
            ("BACKGROUND", (0, 0), (-1, -1), GREEN),
            ("BOX", (0, 0), (-1, -1), 0, GREEN),
            ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
            ("ROUNDEDCORNERS", [4, 4, 4, 4]),
            ("LEFTPADDING", (0, 0), (-1, -1), 0),
            ("RIGHTPADDING", (0, 0), (-1, -1), 0),
            ("TOPPADDING", (0, 0), (-1, -1), 0),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
        ]))
        content = [P(title, "StepTitle"), P(body, "StepBody")]
        rows.append([n, content])
    tbl = Table(rows, colWidths=[12 * mm, width - 12 * mm], hAlign="LEFT")
    tbl.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 6),
        ("TOPPADDING", (0, 0), (-1, -1), 2),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
        ("LINEBEFORE", (1, 0), (1, -1), 0.5, LINE),
        ("LEFTPADDING", (1, 0), (1, -1), 8),
    ]))
    return tbl


def section_title(num: str, title: str, intro: str | None = None):
    flow = [P(f"{num}  {title}", "H1Ludika"), Rule(170 * mm)]
    if intro:
        flow.append(P(intro))
    return flow


def table(data, widths, header=True, row_bgs=None, repeat_rows=1, font_size=None):
    converted = []
    for r, row in enumerate(data):
        converted.append([P(str(cell), "TableHead" if header and r == 0 else "TableCell") for cell in row])
    tbl = Table(converted, colWidths=widths, repeatRows=repeat_rows if header else 0, hAlign="LEFT")
    commands = [
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("GRID", (0, 0), (-1, -1), 0.35, LINE),
        ("LEFTPADDING", (0, 0), (-1, -1), 5),
        ("RIGHTPADDING", (0, 0), (-1, -1), 5),
        ("TOPPADDING", (0, 0), (-1, -1), 5),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
    ]
    if header:
        commands.extend([
            ("BACKGROUND", (0, 0), (-1, 0), PLUM),
            ("TEXTCOLOR", (0, 0), (-1, 0), WHITE),
        ])
    if row_bgs:
        for idx, bg in row_bgs.items():
            commands.append(("BACKGROUND", (0, idx), (-1, idx), bg))
    tbl.setStyle(TableStyle(commands))
    return tbl


def ui_shell(active: str, items: Sequence[str], body: Sequence[Flowable], width=170 * mm):
    nav_cells = []
    for item in items:
        nav_cells.append(P(item, "NavLabel"))
    nav = Table([nav_cells], colWidths=[width / len(items)] * len(items), rowHeights=[10 * mm])
    nav.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), NIGHT),
        ("BACKGROUND", (items.index(active), 0), (items.index(active), 0), GREEN),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("BOX", (0, 0), (-1, -1), 0.8, NIGHT),
        ("LEFTPADDING", (0, 0), (-1, -1), 2),
        ("RIGHTPADDING", (0, 0), (-1, -1), 2),
    ]))
    content = Table([[body]], colWidths=[width], hAlign="LEFT")
    content.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), WHITE),
        ("BOX", (0, 0), (-1, -1), 0.8, LINE),
        ("LEFTPADDING", (0, 0), (-1, -1), 10),
        ("RIGHTPADDING", (0, 0), (-1, -1), 10),
        ("TOPPADDING", (0, 0), (-1, -1), 10),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 10),
    ]))
    return [nav, content]


def mini_card(title: str, body: str, color=GREEN, width=49 * mm, height=None):
    data = [[P(title, "TableCellBold")], [P(body, "MockBody")]]
    kwargs = {"colWidths": [width]}
    if height:
        kwargs["rowHeights"] = [height]
    t = Table(data, **kwargs)
    t.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), PALE_GREEN if color == GREEN else ROSE),
        ("BOX", (0, 0), (-1, -1), 0.7, LINE),
        ("LINEABOVE", (0, 0), (-1, 0), 3, color),
        ("LEFTPADDING", (0, 0), (-1, -1), 6),
        ("RIGHTPADDING", (0, 0), (-1, -1), 6),
        ("TOPPADDING", (0, 0), (-1, 0), 6),
        ("BOTTOMPADDING", (0, 0), (-1, 0), 2),
        ("TOPPADDING", (0, 1), (-1, 1), 1),
        ("BOTTOMPADDING", (0, 1), (-1, 1), 6),
    ]))
    return t


def on_page(canvas, doc):
    canvas.saveState()
    width, height = A4
    if doc.page == 1:
        canvas.restoreState()
        return
    # Header rule and small brand marker.
    canvas.setStrokeColor(LINE)
    canvas.setLineWidth(0.6)
    canvas.line(18 * mm, height - 13 * mm, width - 18 * mm, height - 13 * mm)
    canvas.setFillColor(GREEN)
    canvas.circle(21 * mm, height - 9.5 * mm, 1.6 * mm, stroke=0, fill=1)
    canvas.setFont(BOLD_FONT, 7)
    canvas.setFillColor(PLUM)
    canvas.drawString(25 * mm, height - 11 * mm, "LUDIKA")
    canvas.setFont(BODY_FONT, 6.5)
    canvas.setFillColor(MUTED)
    canvas.drawRightString(width - 18 * mm, height - 11 * mm, "Manual de usuario · v1.0")
    # Footer.
    canvas.setStrokeColor(LINE)
    canvas.line(18 * mm, 13 * mm, width - 18 * mm, 13 * mm)
    canvas.setFont(BODY_FONT, 6.5)
    canvas.setFillColor(MUTED)
    canvas.drawString(18 * mm, 8 * mm, "Ludika · Aprende cultura mexicana jugando")
    canvas.drawRightString(width - 18 * mm, 8 * mm, f"{doc.page - 1}")
    canvas.restoreState()


class ManualDocTemplate(BaseDocTemplate):
    def __init__(self, filename, **kwargs):
        super().__init__(filename, **kwargs)
        frame = Frame(18 * mm, 19 * mm, 174 * mm, 262 * mm, leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0, id="normal")
        self.addPageTemplates([PageTemplate(id="manual", frames=[frame], onPage=on_page)])


def cover_story():
    story = [Spacer(1, 20 * mm), Band(174 * mm, 5), Spacer(1, 18 * mm)]
    if LOGO.exists():
        img = Image(str(LOGO), width=43 * mm, height=43 * mm)
        story.extend([img, Spacer(1, 8 * mm)])
    story.extend([
        P("GUÍA PRÁCTICA PARA TODOS LOS ROLES", "CoverKicker"),
        P("Manual de usuario", "CoverTitle"),
        P("Aprende, responde y administra la experiencia educativa de Ludika", "CoverSub"),
        Spacer(1, 5 * mm),
    ])
    quote = Table([[P("México tiene mil historias. ¿Cuál descubrirás hoy?", "Quote")]], colWidths=[128 * mm])
    quote.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), CREAM),
        ("BOX", (0, 0), (-1, -1), 0.8, LINE),
        ("LEFTPADDING", (0, 0), (-1, -1), 12),
        ("RIGHTPADDING", (0, 0), (-1, -1), 12),
        ("TOPPADDING", (0, 0), (-1, -1), 12),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 12),
    ]))
    story.extend([quote, Spacer(1, 16 * mm)])
    meta = Table([
        [P("Versión", "TableCellBold"), P("1.0", "TableCell"), P("Fecha", "TableCellBold"), P("10 de diciembre de 2026", "TableCell")],
        [P("Producto", "TableCellBold"), P("Ludika - Cultura mexicana", "TableCell"), P("Cobertura", "TableCellBold"), P("Alumno · Maestro · Administrador", "TableCell")],
    ], colWidths=[26 * mm, 47 * mm, 25 * mm, 76 * mm])
    meta.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), WHITE),
        ("GRID", (0, 0), (-1, -1), 0.35, LINE),
        ("LEFTPADDING", (0, 0), (-1, -1), 6),
        ("RIGHTPADDING", (0, 0), (-1, -1), 6),
        ("TOPPADDING", (0, 0), (-1, -1), 6),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
    ]))
    story.append(meta)
    story.extend([Spacer(1, 24 * mm), Band(174 * mm, 5, (TERRACOTTA, ROSE, GREEN, TERRACOTTA))])
    return story


def build_story():
    story = []
    story.extend(cover_story())
    story.append(PageBreak())

    # 1. Inicio y mapa de roles.
    story.extend(section_title("01", "Antes de comenzar", "Ludika es una plataforma web educativa. Puedes explorar contenido sin cuenta; para guardar puntos, resultados y rachas necesitas iniciar sesión."))
    story.append(Spacer(1, 2 * mm))
    story.append(P("Ruta rápida", "H2Ludika"))
    flow = Table([
        [mini_card("1. Explora", "Inicio, lecciones y cuestionarios están disponibles desde la barra superior.", GREEN), mini_card("2. Regístrate", "La creación pública de cuenta corresponde al rol alumno.", TERRACOTTA), mini_card("3. Aprende", "Lee una lección y márcala como leída para sumar puntos.", GREEN)],
        [mini_card("4. Responde", "Elige opciones, revisa la retroalimentación y finaliza el cuestionario.", TERRACOTTA), mini_card("5. Revisa", "Consulta nivel, racha, insignias, puntos y clasificación.", GREEN), mini_card("6. Administra", "Según tu rol, gestiona quizzes, contenido, usuarios o evidencias.", TERRACOTTA)],
    ], colWidths=[56 * mm, 56 * mm, 56 * mm])
    flow.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 4), ("TOPPADDING", (0, 0), (-1, -1), 0),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
    ]))
    story.append(flow)
    story.append(P("Permisos por rol", "H2Ludika"))
    role_data = [
        ["Rol", "Qué puede hacer", "Qué ve en la interfaz"],
        ["Alumno", "Explorar lecciones y quizzes públicos; marcar lecturas; enviar intentos; consultar su progreso, insignias y ranking.", "Inicio, Lecciones, Cuestionarios, Mi Progreso y Configuración."],
        ["Maestro", "Todo lo anterior, además de crear, consultar, editar, publicar y eliminar sus quizzes y preguntas; consultar resultados y progreso de usuarios mediante permisos de maestro.", "La interfaz pública y Mi Progreso. La implementación actual no muestra un menú visual de Administración para este rol; la gestión docente está disponible en los endpoints autorizados/Swagger."],
        ["Administrador", "Acceso total: gestión de categorías, lecciones, quizzes, preguntas, usuarios, roles, resultados, módulos exclusivos y evidencias.", "Todo lo anterior y el botón Administración."],
    ]
    story.append(table(role_data, [25 * mm, 78 * mm, 71 * mm], row_bgs={1: PALE_GREEN, 2: CREAM, 3: PALE_BLUE}))
    story.append(Spacer(1, 4 * mm))
    story.append(callout("Nota sobre los módulos exclusivos", "Programación, Inglés, Teología y Medicina están marcados como contenido exclusivo de administrador. No aparecerán para alumno ni maestro, aunque exista un filtro o una URL conocida.", PALE_GOLD, TERRACOTTA))
    story.append(PageBreak())

    # 2. Acceso.
    story.extend(section_title("02", "Entrar, registrarse y cerrar sesión", "El acceso se abre desde el botón Iniciar Sesión en la esquina superior derecha. La ventana permite alternar entre ingreso y registro."))
    story.append(P("Iniciar sesión", "H2Ludika"))
    story.append(step_table([
        ("Abre la ventana", "Selecciona Iniciar Sesión. Si ya existe una sesión válida, verás tu nombre, tu rol y el botón para cerrar sesión."),
        ("Captura tus datos", "Escribe el correo electrónico y la contraseña. Revisa que no haya espacios adicionales y que el correo sea el de tu cuenta."),
        ("Ingresa", "Pulsa Ingresar a la plataforma. Si las credenciales son correctas, el modal se cierra y la barra superior muestra tu rol."),
        ("Cierra la sesión", "Selecciona el icono de salida junto a tu nombre. La aplicación regresa a Inicio y deja de mostrar Mi Progreso."),
    ]))
    story.append(P("Crear una cuenta de alumno", "H2Ludika"))
    story.append(step_table([
        ("Cambia a registro", "En el modal selecciona ¿Eres nuevo alumno? Regístrate aquí."),
        ("Completa el formulario", "Indica nombre, apellidos, nombre de usuario, correo y contraseña. El nombre de usuario debe tener 3 a 30 caracteres, sin espacios; la contraseña, al menos 8 caracteres."),
        ("Confirma", "Pulsa Registrar mi cuenta. El registro público crea una cuenta de alumno y abre la sesión automáticamente."),
    ]))
    story.append(callout("Si aparece un error", "Un correo o nombre de usuario ya utilizado no puede registrarse de nuevo. Si las credenciales son inválidas, vuelve a capturarlas. Si la sesión se invalida, inicia sesión otra vez; Ludika limpia el token local cuando no puede validar el perfil.", PALE_RED, TERRACOTTA))
    story.append(P("Cuentas de demostración para desarrollo", "H2Ludika"))
    demo = [
        ["Rol", "Correo", "Contraseña", "Uso recomendado"],
        ["Alumno", "alumno@triviaapp.com", "Admin1234!", "Probar aprendizaje y progreso"],
        ["Maestro", "maestro@triviaapp.com", "Admin1234!", "Probar permisos docentes"],
        ["Administrador", "admin@triviaapp.com", "Admin1234!", "Probar el panel administrativo"],
    ]
    story.append(table(demo, [29 * mm, 49 * mm, 31 * mm, 61 * mm], row_bgs={1: PALE_GREEN, 2: CREAM, 3: PALE_BLUE}))
    story.append(Spacer(1, 2 * mm))
    story.append(P("Estas cuentas son datos de semilla para desarrollo. No deben usarse en producción ni compartirse con usuarios reales.", "SmallLudika"))
    story.append(PageBreak())

    # 3. Navegación.
    story.extend(section_title("03", "Conocer la pantalla", "La navegación se mantiene en la parte superior y cambia según el estado de sesión y el rol."))
    story.extend(ui_shell("Inicio", ["Inicio", "Lecciones", "Cuestionarios", "Mi Progreso", "Ajustes"], [
        P("México tiene mil historias. ¿Cuál descubrirás hoy?", "MockTitle"),
        Spacer(1, 2 * mm),
        P("Desde Inicio puedes entrar al reto recomendado, explorar un área cultural o abrir la galería de postales.", "MockBody"),
        Spacer(1, 3 * mm),
        Table([[P("Ir a cuestionarios", "TableCellBold"), P("Explorar lecciones", "TableCellBold"), P("Historia · Tradiciones · Gastronomía · Arte", "MockTiny")]], colWidths=[45 * mm, 47 * mm, 70 * mm], style=TableStyle([
            ("BACKGROUND", (0, 0), (0, 0), GREEN), ("TEXTCOLOR", (0, 0), (0, 0), WHITE),
            ("BACKGROUND", (1, 0), (1, 0), ROSE), ("BACKGROUND", (2, 0), (2, 0), CREAM),
            ("BOX", (0, 0), (-1, -1), 0.4, LINE), ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
            ("LEFTPADDING", (0, 0), (-1, -1), 6), ("RIGHTPADDING", (0, 0), (-1, -1), 6),
            ("TOPPADDING", (0, 0), (-1, -1), 6), ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
        ])),
    ]))
    story.append(Spacer(1, 4 * mm))
    nav_data = [
        ["Elemento", "Qué hace", "Disponible para"],
        ["Logo Ludika", "Regresa a Inicio y limpia el filtro de área.", "Todos"],
        ["Lecciones", "Abre la biblioteca cultural y sus filtros.", "Todos"],
        ["Cuestionarios", "Muestra quizzes publicados y filtros por área.", "Todos"],
        ["Mi Progreso", "Muestra puntos, nivel, racha, insignias y ranking.", "Sesión iniciada"],
        ["Administración", "Abre panel de contenido, usuarios, auditoría y evidencias.", "Administrador"],
        ["Configuración", "Idioma, tamaño de texto, contraste, movimiento y espaciado.", "Todos"],
        ["Perfil / rol", "Abre Mi Progreso; muestra nombre y rol.", "Sesión iniciada"],
    ]
    story.append(table(nav_data, [34 * mm, 84 * mm, 52 * mm], row_bgs={1: PALE_GREEN, 3: PALE_GREEN, 5: PALE_BLUE, 6: CREAM}))
    story.append(P("Inicio y galería", "H2Ludika"))
    story.append(bullet_list([
        "Usa Ir a cuestionarios para ver la lista completa o seleccionar un área desde la página inicial.",
        "Usa Explorar lecciones para leer el contenido antes de responder una trivia.",
        "La tarjeta de reto recomendado puede mostrar el primer quiz disponible o recuperar el quiz que dejaste a medias.",
        "Las postales de México abren una vista ampliada; presiona Escape o cierra el visor para volver.",
    ]))
    story.append(PageBreak())

    # 4. Lecciones.
    story.extend(section_title("04", "Leer lecciones y ganar puntos", "Las lecciones son lecturas ilustradas organizadas por área cultural y dificultad. Su lectura es pública; el registro de la lectura requiere una sesión."))
    story.extend(ui_shell("Lecciones", ["Inicio", "Lecciones", "Cuestionarios", "Mi Progreso", "Ajustes"], [
        P("Biblioteca Cultural Mexicana", "MockTitle"),
        Spacer(1, 1 * mm),
        P("Lecciones culturales", "H2Ludika"),
        P("Filtra por Historia, Tradiciones, Gastronomía o Arte; después escribe una palabra en Buscar una lección.", "MockBody"),
        Spacer(1, 3 * mm),
        Table([[mini_card("Historia", "3 lecciones · Básico", GREEN, 50 * mm), mini_card("Tradiciones", "Lecturas ilustradas", TERRACOTTA, 50 * mm), mini_card("Gastronomía", "Sabores y patrimonio", GREEN, 50 * mm)]], colWidths=[52 * mm, 52 * mm, 52 * mm], style=TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 3)])),
    ]))
    story.append(P("Pasos para completar una lección", "H2Ludika"))
    story.append(step_table([
        ("Filtra o busca", "Selecciona Todas o un área. En el campo de búsqueda escribe parte del título, resumen o área."),
        ("Abre la tarjeta", "Haz clic en la tarjeta. Verás imagen, región, área, dificultad, resumen y contenido completo."),
        ("Lee con calma", "El contenido conserva saltos de línea y presenta un resumen de Quetzalcóatl cuando está disponible."),
        ("Marca como leída", "Al final selecciona Marcar como Leída (+5 pts). Debes estar autenticado; el sistema registra la lectura y muestra la confirmación."),
        ("Vuelve al listado", "Usa Volver al listado para elegir otra lección o cambia directamente a Cuestionarios."),
    ]))
    story.append(callout("Buenas prácticas de estudio", "Lee primero el resumen, identifica fechas, nombres y conceptos clave, y después resuelve el cuestionario del mismo tema. Si el botón de lectura abre el acceso, inicia sesión y repite la acción.", PALE_GREEN, GREEN))
    story.append(PageBreak())

    # 5. Quizzes.
    story.extend(section_title("05", "Resolver un cuestionario", "Los cuestionarios son evaluaciones de opción múltiple. Cada tarjeta muestra área, dificultad, número de preguntas y puntaje aprobatorio."))
    story.append(P("Elegir un cuestionario", "H2Ludika"))
    story.append(step_table([
        ("Abre Cuestionarios", "Desde la barra superior o desde Inicio, entra a la lista de quizzes publicados."),
        ("Filtra", "Usa Todas, Historia, Tradiciones, Gastronomía o Arte. El administrador también puede ver los filtros exclusivos de Programación, Inglés, Teología y Medicina."),
        ("Busca", "Escribe una palabra del título, descripción o área en Buscar cuestionario."),
        ("Revisa la tarjeta", "Comprueba dificultad y porcentaje aprobatorio. Pulsa Comenzar para abrir la primera pregunta."),
    ]))
    story.append(P("Responder cada pregunta", "H2Ludika"))
    quiz_mock = Table([
        [P("Pregunta 2 de 4", "TableCellBold"), P("Auto-voz: Desactivada", "MockTiny")],
        [P("¿Qué acontecimiento marcó el inicio del movimiento de Independencia?", "MockTitle")],
        [P("A   El Grito de Dolores", "TableCellBold")],
        [P("B   El Plan de Ayala", "TableCell")],
        [P("C   La Constitución de 1917", "TableCell")],
        [P("D   El Abrazo de Acatempan", "TableCell")],
        [P("Anterior", "TableCell") , P("Siguiente ->", "TableCellBold")],
    ], colWidths=[85 * mm, 85 * mm])
    quiz_mock.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), CREAM), ("SPAN", (0, 1), (-1, 1)),
        ("SPAN", (0, 2), (-1, 2)), ("SPAN", (0, 3), (-1, 3)), ("SPAN", (0, 4), (-1, 4)), ("SPAN", (0, 5), (-1, 5)),
        ("BACKGROUND", (0, 2), (-1, 2), PALE_GREEN), ("BACKGROUND", (0, 3), (-1, 3), WHITE),
        ("BACKGROUND", (0, 4), (-1, 4), WHITE), ("BACKGROUND", (0, 5), (-1, 5), WHITE),
        ("BACKGROUND", (1, 6), (1, 6), GREEN), ("TEXTCOLOR", (1, 6), (1, 6), WHITE),
        ("GRID", (0, 0), (-1, -1), 0.45, LINE), ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("LEFTPADDING", (0, 0), (-1, -1), 7), ("RIGHTPADDING", (0, 0), (-1, -1), 7),
        ("TOPPADDING", (0, 0), (-1, -1), 6), ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
    ]))
    story.append(quiz_mock)
    story.append(Spacer(1, 3 * mm))
    story.append(bullet_list([
        "Selecciona una opción. Ludika verifica la respuesta y muestra retroalimentación correcta o incorrecta.",
        "Usa Anterior y Siguiente para moverte. El progreso se guarda localmente por usuario o invitado para poder retomar la partida.",
        "Activa Auto-voz para leer automáticamente al avanzar, o usa Escuchar pregunta para leer pregunta y opciones en voz alta.",
        "En la última pregunta, selecciona Finalizar y Calificar. Si no hay sesión, Ludika abre el inicio de sesión antes de enviar el intento.",
    ]))
    story.append(callout("Sobre el tiempo", "El cuestionario puede tener un límite de tiempo definido por su configuración. Si la tarjeta o la pantalla no muestran contador, el quiz no tiene límite visible para el usuario. El tiempo empleado puede registrarse junto con el intento.", PALE_GOLD, TERRACOTTA))
    story.append(PageBreak())

    # 6. Resultados.
    story.extend(section_title("06", "Entender el resultado y repasar errores", "Al finalizar, Ludika calcula porcentaje, aciertos, errores, aprobación y puntos ganados."))
    result_cards = Table([[mini_card("Calificación", "Porcentaje obtenido", GREEN, 50 * mm), mini_card("Aciertos", "Respuestas correctas", GREEN, 50 * mm), mini_card("Errores", "Incorrectas o sin responder", TERRACOTTA, 50 * mm)]], colWidths=[55 * mm, 55 * mm, 55 * mm])
    result_cards.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 3)]))
    story.append(result_cards)
    story.append(Spacer(1, 4 * mm))
    story.append(P("Qué significa cada dato", "H2Ludika"))
    result_data = [
        ["Dato", "Cómo se obtiene", "Qué hacer"],
        ["Calificación", "Puntos obtenidos / puntos máximos x 100.", "Compárala con el aprobatorio de la tarjeta."],
        ["Aciertos", "Número de respuestas correctas.", "Identifica los temas que ya dominas."],
        ["Errores", "Preguntas incorrectas más las que quedaron sin responder.", "Abre Ver respuestas incorrectas para estudiarlas."],
        ["Puntos ganados", "Puntos de respuestas correctas más el bono de aprobación cuando corresponde.", "Revisa el total en Mi Progreso."],
    ]
    story.append(table(result_data, [32 * mm, 73 * mm, 55 * mm], row_bgs={1: PALE_GREEN, 2: CREAM, 3: PALE_RED, 4: PALE_BLUE}))
    story.append(P("Repasar respuestas incorrectas", "H2Ludika"))
    story.append(step_table([
        ("Abre el repaso", "En el resultado, pulsa Ver respuestas incorrectas (n)."),
        ("Compara", "Cada bloque muestra la pregunta, Tu respuesta y Respuesta correcta. Si no contestaste, aparece Sin responder."),
        ("Lee la explicación", "El bloque ¿Por qué? muestra la explicación configurada por quien creó la pregunta; si no existe, aparece una explicación alternativa."),
        ("Reintenta", "Pulsa Reintentar para comenzar el mismo cuestionario desde la primera pregunta o Volver a Cuestionarios para elegir otro."),
    ]))
    story.append(callout("Importante", "El resultado se envía al servidor solo cuando finalizas el cuestionario con una sesión válida. La retroalimentación individual puede aparecer antes de enviar el intento, pero no sustituye al resultado guardado.", PALE_BLUE, GREEN))
    story.append(PageBreak())

    # 7. Progreso.
    story.extend(section_title("07", "Consultar Mi Progreso", "Mi Progreso resume el avance de la cuenta autenticada y presenta la clasificación pública."))
    progress_cards = Table([[mini_card("Puntos acumulados", "XP y nivel actual", GREEN, 42 * mm), mini_card("Racha actual", "Días consecutivos", TERRACOTTA, 42 * mm), mini_card("Trivias aprobadas", "Cuestionarios superados", GREEN, 42 * mm), mini_card("Temas estudiados", "Lecciones leídas", TERRACOTTA, 42 * mm)]], colWidths=[44 * mm] * 4)
    progress_cards.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 2)]))
    story.append(progress_cards)
    story.append(P("Elementos del panel", "H2Ludika"))
    progress_data = [
        ["Sección", "Qué muestra", "Cómo mejorarla"],
        ["Puntos y nivel", "XP acumulada y nivel actual.", "Lee lecciones, responde quizzes y aprueba para sumar el bono."],
        ["Racha", "Días de actividad actual y récord histórico.", "Mantén una actividad de estudio constante."],
        ["Insignias", "Logros obtenidos por participación y conocimiento cultural.", "Completa tu primer quiz, cubre las áreas y alcanza los criterios mostrados."],
        ["Tabla de clasificación", "Ranking, nombre de usuario, puntos y nivel de los mejores jugadores.", "Aumenta tu XP y revisa tu posición."],
    ]
    story.append(table(progress_data, [35 * mm, 70 * mm, 55 * mm], row_bgs={1: PALE_GREEN, 2: CREAM, 3: PALE_BLUE, 4: PALE_GOLD}))
    story.append(P("Flujo recomendado para el alumno", "H2Ludika"))
    story.append(step_table([
        ("Estudia", "Abre una lección y completa la lectura."),
        ("Practica", "Responde un cuestionario del mismo tema."),
        ("Comprueba", "Revisa el resultado y repasa tus errores."),
        ("Mide", "Regresa a Mi Progreso para ver el impacto en puntos, nivel, racha e insignias."),
    ]))
    story.append(PageBreak())

    # 8. Ajustes.
    story.extend(section_title("08", "Configuración y accesibilidad", "El botón de engrane abre un panel persistente de preferencias. Los cambios se guardan localmente en el navegador."))
    settings_data = [
        ["Ajuste", "Opciones", "Cuándo usarlo"],
        ["Idioma", "Español / English", "Si necesitas cambiar el idioma de toda la interfaz."],
        ["Tamaño del texto", "Normal / Grande / Muy grande", "Para leer con mayor comodidad."],
        ["Alto contraste", "Activado / Desactivado", "Para reforzar bordes, texto y fondos."],
        ["Reducir movimiento", "Activado / Desactivado", "Para reducir animaciones y transiciones."],
        ["Espaciado de lectura", "Activado / Desactivado", "Para aumentar espacio entre líneas y letras."],
        ["Restablecer preferencias", "Vuelve a valores iniciales", "Cuando quieras empezar con configuración predeterminada."],
    ]
    story.append(table(settings_data, [43 * mm, 50 * mm, 67 * mm], row_bgs={1: PALE_GREEN, 2: CREAM, 3: PALE_BLUE, 4: PALE_GREEN, 5: CREAM, 6: PALE_RED}))
    story.append(P("Cómo aplicar un ajuste", "H2Ludika"))
    story.append(step_table([
        ("Abre Configuración", "Pulsa el engrane. El panel puede cerrarse con X, Escape o haciendo clic fuera."),
        ("Elige idioma", "Selecciona ES o EN. El título de la pestaña y todos los textos se actualizan."),
        ("Ajusta lectura", "Selecciona el tamaño de texto y activa o desactiva los interruptores de accesibilidad."),
        ("Verifica", "Navega a una lección o quiz para comprobar que la lectura, el contraste y el espaciado te resultan cómodos."),
    ]))
    story.append(callout("Preferencias por navegador", "Las preferencias se guardan en el almacenamiento local del navegador. Si cambias de dispositivo o borras los datos del sitio, es posible que debas configurarlas de nuevo.", PALE_GOLD, TERRACOTTA))
    story.append(PageBreak())

    # 9. Alumno.
    story.extend(section_title("09", "Guía específica para alumno", "El rol alumno está pensado para aprender, practicar y conservar un historial personal."))
    story.append(P("Objetivos principales", "H2Ludika"))
    story.append(bullet_list([
        "Explorar las cuatro áreas culturales públicas: Historia, Tradiciones, Gastronomía y Arte.",
        "Leer lecciones y registrar la lectura para sumar +5 puntos por lección marcada.",
        "Completar cuestionarios publicados y alcanzar el porcentaje aprobatorio.",
        "Revisar el resultado y usar las explicaciones para decidir qué estudiar después.",
        "Consultar puntos, nivel, racha, insignias y tabla de clasificación desde Mi Progreso.",
    ]))
    story.append(P("Sesión sugerida de 15 minutos", "H2Ludika"))
    study = Table([
        [P("Minutos", "TableHead"), P("Actividad", "TableHead"), P("Resultado", "TableHead")],
        [P("0 - 2", "TableCellBold"), P("Iniciar sesión y elegir un área.", "TableCell"), P("Tema definido.", "TableCell")],
        [P("2 - 8", "TableCellBold"), P("Leer una lección y pulsar Marcar como Leída.", "TableCell"), P("Comprensión base y +5 pts.", "TableCell")],
        [P("8 - 13", "TableCellBold"), P("Resolver el cuestionario del tema.", "TableCell"), P("Aciertos, errores y porcentaje.", "TableCell")],
        [P("13 - 15", "TableCellBold"), P("Repasar errores y mirar Mi Progreso.", "TableCell"), P("Siguiente acción de estudio.", "TableCell")],
    ], colWidths=[28 * mm, 88 * mm, 54 * mm])
    study.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), PLUM), ("GRID", (0, 0), (-1, -1), 0.35, LINE),
        ("BACKGROUND", (0, 1), (-1, 1), PALE_GREEN), ("BACKGROUND", (0, 3), (-1, 3), CREAM),
        ("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 5),
        ("RIGHTPADDING", (0, 0), (-1, -1), 5), ("TOPPADDING", (0, 0), (-1, -1), 5),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
    ]))
    story.append(study)
    story.append(P("Si algo no aparece", "H2Ludika"))
    story.append(bullet_list([
        "Mi Progreso solo aparece después de iniciar sesión.",
        "Las áreas exclusivas no están disponibles para alumno.",
        "Un quiz o una lección en borrador no aparece en el catálogo público.",
        "Si cerraste el navegador antes de finalizar un quiz, vuelve a Cuestionarios y busca la tarjeta de reto recomendado para retomarlo.",
    ], bullet_color=TERRACOTTA))
    story.append(PageBreak())

    # 10. Maestro.
    story.extend(section_title("10", "Guía específica para maestro", "El rol maestro está diseñado para crear evaluaciones y consultar resultados sin administrar cuentas ni lecciones globales."))
    story.append(P("Capacidades del maestro", "H2Ludika"))
    teacher_data = [
        ["Capacidad", "Alcance"],
        ["Crear quizzes", "Puede crear cuestionarios asociados a una categoría y registrarlos con su propia cuenta."],
        ["Gestionar preguntas", "Puede crear, consultar, actualizar, agregar opciones y eliminar preguntas de quizzes."],
        ["Publicar o retirar", "Puede publicar y despublicar sus cuestionarios según el flujo de contenido."],
        ["Editar y eliminar", "Puede editar o eliminar sus propios quizzes; el administrador puede hacerlo sobre cualquier quiz."],
        ["Consultar resultados", "Puede listar resultados, consultar estadísticas de quizzes y ver el progreso de usuarios según permisos."],
        ["No administrar usuarios", "El cambio de roles, activación/suspensión y eliminación de usuarios pertenece al administrador."],
    ]
    story.append(table(teacher_data, [47 * mm, 123 * mm], row_bgs={1: PALE_GREEN, 2: CREAM, 3: PALE_BLUE, 4: PALE_GREEN, 5: CREAM, 6: PALE_RED}))
    story.append(P("Flujo docente recomendado", "H2Ludika"))
    story.append(step_table([
        ("Define el objetivo", "Elige área, dificultad, categoría, descripción y porcentaje aprobatorio."),
        ("Crea el quiz", "Registra el cuestionario y sus preguntas de opción múltiple con una sola respuesta correcta por pregunta."),
        ("Revisa las opciones", "Comprueba texto, orden, respuesta correcta y explicación de retroalimentación."),
        ("Publica", "Publica el quiz cuando esté listo; mientras permanezca como borrador no aparecerá al alumno."),
        ("Observa resultados", "Consulta resultados y estadísticas para identificar preguntas difíciles y orientar la siguiente lección."),
    ]))
    story.append(callout("Disponibilidad de la interfaz", "En la interfaz visual actual, el botón Administración se reserva al rol administrador. Para el maestro, la gestión docente está protegida en la API y documentada en Swagger. Si se requiere un panel visual para maestros, es una mejora de producto pendiente.", PALE_BLUE, GREEN))
    story.append(PageBreak())

    # 11. Admin overview.
    story.extend(section_title("11", "Panel de administración", "El botón Administración aparece únicamente para administrador. El panel se divide en cinco vistas de trabajo."))
    admin_data = [
        ["Vista", "Para qué sirve", "Acciones principales"],
        ["Panel general", "Indicadores de usuarios, contenido y resultados.", "Actualizar datos, revisar actividad reciente y servicios."],
        ["Gestión de contenido", "Categorías, lecciones, preguntas y quizzes.", "Buscar, filtrar, crear, publicar, retirar, archivar y eliminar."],
        ["Usuarios y roles", "Cuentas registradas y estado de acceso.", "Buscar, filtrar por rol/estado, cambiar rol, activar o suspender."],
        ["Auditoría y actividad", "Resultados de aprendizaje disponibles.", "Revisar participante, evaluación, porcentaje, aprobación y fecha."],
        ["Pruebas y evidencias", "Casos de prueba del proyecto.", "Filtrar, abrir evidencia, paginar y exportar CSV."],
    ]
    story.append(table(admin_data, [40 * mm, 65 * mm, 65 * mm], row_bgs={1: PALE_GREEN, 2: CREAM, 3: PALE_BLUE, 4: PALE_GREEN, 5: PALE_GOLD}))
    story.append(P("Panel general", "H2Ludika"))
    story.append(bullet_list([
        "Tarjetas de resumen: usuarios registrados, alumnos, maestros, administradores, lecciones publicadas, categorías, quizzes publicados y resultados recientes.",
        "Actividad reciente: muestra los últimos resultados disponibles y el porcentaje alcanzado.",
        "Servicios: indica el estado de la API y la cantidad de cuentas, recursos y resultados recuperados.",
        "Usa Actualizar para volver a cargar la información desde el backend.",
    ]))
    story.append(callout("Antes de borrar", "La eliminación de contenido o usuarios solicita confirmación. Verifica título, correo y rol antes de aceptar; revisa también si existen relaciones que dependan de ese registro.", PALE_RED, TERRACOTTA))
    story.append(PageBreak())

    # 12. Admin content.
    story.extend(section_title("12", "Gestionar contenido como administrador", "El área Gestión de contenido concentra el ciclo de vida de categorías, lecciones, quizzes y preguntas."))
    story.append(P("Crear contenido", "H2Ludika"))
    story.append(step_table([
        ("Selecciona la pestaña", "Elige Categorías, Lecciones, Preguntas o Quizzes."),
        ("Pulsa Nuevo elemento", "Se abre el formulario y puedes cambiar el tipo antes de guardarlo."),
        ("Completa los campos", "Indica título o nombre, descripción/resumen, área, categoría, dificultad y contenido según el tipo."),
        ("Agrega la primera pregunta", "Al crear un quiz, captura el enunciado, cuatro opciones, la opción correcta y una explicación opcional."),
        ("Guarda como borrador", "El formulario crea lecciones y quizzes con isPublished=false. Revisa la lista y publícalos cuando estén listos."),
    ]))
    story.append(P("Datos mínimos por tipo", "H2Ludika"))
    content_data = [
        ["Tipo", "Campos y validaciones relevantes", "Estado inicial"],
        ["Categoría", "Nombre, descripción y área.", "Publicada/activa al crear; puede archivarse."],
        ["Lección", "Título, resumen opcional, contenido, área, categoría y dificultad. El contenido debe tener al menos 50 caracteres.", "Borrador."],
        ["Quiz", "Título, descripción, área, categoría, dificultad y primera pregunta con cuatro opciones y respuesta correcta.", "Borrador."],
        ["Pregunta", "Quiz de destino, enunciado, opciones A-D, respuesta correcta y explicación opcional.", "Publicada dentro del quiz."],
    ]
    story.append(table(content_data, [30 * mm, 103 * mm, 37 * mm], row_bgs={1: PALE_GREEN, 2: CREAM, 3: PALE_BLUE, 4: PALE_GREEN}))
    story.append(P("Publicar, retirar y filtrar", "H2Ludika"))
    story.append(bullet_list([
        "Usa Buscar contenido para localizar por título o área.",
        "Filtra por Publicado, Borrador o Archivado y por área cultural.",
        "En lecciones y quizzes, selecciona Publicar para hacer visible el registro o Retirar para devolverlo a estado no publicado.",
        "En categorías, usa Archivar o Activar para cambiar su visibilidad.",
        "En preguntas, selecciona el quiz desde el selector para revisar las preguntas registradas.",
    ]))
    story.append(PageBreak())

    # 13. Admin users, audit, evidence.
    story.extend(section_title("13", "Usuarios, resultados y evidencias", "Estas vistas permiten mantener la operación y comprobar el estado de la aplicación."))
    story.append(P("Usuarios y roles", "H2Ludika"))
    story.append(step_table([
        ("Busca una cuenta", "Escribe nombre, apellidos, correo o username en Buscar usuario."),
        ("Filtra", "Usa los selectores de rol y estado para mostrar alumno, maestro, administrador, activa o inactiva."),
        ("Cambia el rol", "Selecciona Alumno, Maestro o Administrador en la fila correspondiente. El cambio modifica los permisos de acceso."),
        ("Activa o suspende", "Usa Suspender o Activar. Una cuenta suspendida no debe utilizarse para iniciar sesión."),
    ]))
    story.append(P("Auditoría y actividad", "H2Ludika"))
    story.append(bullet_list([
        "Revisa participante, evaluación, resultado y fecha.",
        "El porcentaje y la etiqueta Aprobado/Intento ayudan a identificar avance y necesidad de refuerzo.",
        "La vista actual muestra eventos evaluativos disponibles; no es una bitácora completa de acciones administrativas.",
    ], bullet_color=TERRACOTTA))
    story.append(P("Pruebas y evidencias", "H2Ludika"))
    evidence_data = [
        ["Control", "Uso"],
        ["Tipo", "Todos, Caja blanca o Caja negra."],
        ["Resultado", "Todos, Aprobado, Fallido o Pendiente."],
        ["Importancia", "Todas, Alta, Media o Baja."],
        ["Ver evidencia", "Abre el detalle con resultado esperado, resultado actual y nota de evidencia."],
        ["Exportar reporte", "Descarga los casos filtrados como ludika-pruebas-y-evidencias.csv."],
    ]
    story.append(table(evidence_data, [42 * mm, 128 * mm], row_bgs={1: PALE_GREEN, 2: CREAM, 3: PALE_BLUE, 4: PALE_GREEN, 5: PALE_GOLD}))
    story.append(callout("Recomendación operativa", "Después de publicar contenido o cambiar un rol, actualiza el panel y comprueba el resultado con una cuenta de prueba del rol afectado.", PALE_GREEN, GREEN))
    story.append(PageBreak())

    # 14. Troubleshooting.
    story.extend(section_title("14", "Solución de problemas", "Estas comprobaciones resuelven los casos más comunes sin perder el avance."))
    faq_data = [
        ["Situación", "Qué revisar", "Solución"],
        ["No puedo ver Mi Progreso", "¿La sesión está activa?", "Inicia sesión; el menú solo aparece para usuarios autenticados."],
        ["No puedo marcar una lección", "¿Aparece el modal de acceso?", "Inicia sesión y vuelve a pulsar Marcar como Leída."],
        ["No puedo finalizar un quiz", "¿Hay sesión válida?", "Inicia sesión antes de Finalizar y Calificar; las respuestas locales se conservan."],
        ["No aparece un contenido", "¿Está publicado? ¿Es exclusivo de admin?", "Pide al administrador que publique el registro o revisa el rol."],
        ["El quiz vuelve a una pregunta anterior", "¿Había avance guardado?", "La app recupera el progreso local del quiz; puedes continuar o reiniciar al ver el resultado."],
        ["No carga la información", "¿El backend está disponible?", "Actualiza la vista y verifica conectividad; el administrador puede revisar el estado de API."],
        ["El texto se ve pequeño", "¿Está activo Ajustes?", "Abre Configuración y elige Grande o Muy grande; también prueba espaciado."],
    ]
    story.append(table(faq_data, [42 * mm, 51 * mm, 77 * mm], row_bgs={1: PALE_GREEN, 2: CREAM, 3: PALE_BLUE, 4: PALE_RED, 5: PALE_GREEN, 6: CREAM, 7: PALE_BLUE}))
    story.append(P("Checklist de soporte", "H2Ludika"))
    story.append(bullet_list([
        "Anota el rol, correo y pantalla donde ocurrió el problema. No compartas contraseñas.",
        "Registra si el problema sucede en Inicio, Lecciones, Cuestionarios, Progreso o Administración.",
        "Si el problema es de contenido, captura título, área, estado y si es exclusivo de administrador.",
        "Si el problema es de un quiz, anota título, número de pregunta y si estabas autenticado.",
        "El administrador puede consultar Pruebas y evidencias para ubicar un caso relacionado.",
    ]))
    story.append(callout("Seguridad", "Nunca envíes contraseñas, tokens ni capturas con información sensible. Las credenciales de demo de este manual son solo para el entorno de desarrollo.", PALE_RED, TERRACOTTA))
    story.append(PageBreak())

    # 15. Quick reference / glossary.
    story.extend(section_title("15", "Referencia rápida", "Una última página para orientar a usuarios, docentes y administradores durante el uso diario."))
    quick_data = [
        ["Necesito...", "Voy a..."],
        ["Leer un tema", "Lecciones -> filtrar/buscar -> abrir tarjeta -> leer -> marcar como leída."],
        ["Practicar", "Cuestionarios -> elegir área -> Comenzar -> seleccionar respuestas -> Finalizar y Calificar."],
        ["Repasar un error", "Resultado -> Ver respuestas incorrectas -> revisar explicación -> Reintentar."],
        ["Ver mi avance", "Iniciar sesión -> Mi Progreso."],
        ["Cambiar accesibilidad", "Configuración -> tamaño, contraste, movimiento o espaciado."],
        ["Crear contenido", "Administrador -> Gestión de contenido -> Nuevo elemento."],
        ["Cambiar un rol", "Administrador -> Usuarios y roles -> selector de rol."],
        ["Consultar resultados", "Maestro o administrador -> resultados/actividad según permisos."],
    ]
    story.append(table(quick_data, [48 * mm, 122 * mm], row_bgs={1: PALE_GREEN, 2: CREAM, 3: PALE_BLUE, 4: PALE_GREEN, 5: CREAM, 6: PALE_BLUE, 7: PALE_GREEN, 8: CREAM}))
    story.append(P("Glosario breve", "H2Ludika"))
    glossary = Table([
        [mini_card("Área", "Historia, Tradiciones, Gastronomía, Arte y módulos exclusivos.", GREEN, 52 * mm), mini_card("Quiz", "Cuestionario de opción múltiple con porcentaje aprobatorio.", TERRACOTTA, 52 * mm), mini_card("XP", "Puntos acumulados que impulsan nivel y clasificación.", GREEN, 52 * mm)],
        [mini_card("Borrador", "Contenido creado pero todavía no visible al público.", TERRACOTTA, 52 * mm), mini_card("Insignia", "Logro obtenido al cumplir una condición de aprendizaje.", GREEN, 52 * mm), mini_card("RBAC", "Control de acceso basado en el rol de la cuenta.", TERRACOTTA, 52 * mm)],
    ], colWidths=[58 * mm, 58 * mm, 58 * mm])
    glossary.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 3), ("BOTTOMPADDING", (0, 0), (-1, -1), 5)]))
    story.append(glossary)
    story.append(Spacer(1, 6 * mm))
    story.append(Band(174 * mm, 4, (GREEN, TERRACOTTA, ROSE, GREEN)))
    story.append(Spacer(1, 4 * mm))
    story.append(P("Ludika · Cultura mexicana para aprender jugando con Quetzalcóatl", "Quote"))
    story.append(Spacer(1, 4 * mm))
    story.append(P("Documento generado a partir de la implementación actual de la aplicación. Si una pantalla cambia, prioriza las etiquetas visibles y las reglas de acceso configuradas por la institución.", "SmallLudika"))
    return story


def main():
    OUT.parent.mkdir(parents=True, exist_ok=True)
    doc = ManualDocTemplate(
        str(OUT), pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm,
        topMargin=15 * mm, bottomMargin=18 * mm, title="Ludika - Manual de usuario",
        author="Ludika", subject="Manual de usuario por roles",
    )
    doc.build(build_story())
    print(OUT)


if __name__ == "__main__":
    main()
