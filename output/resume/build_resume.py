from pathlib import Path
from html import escape
import re
from reportlab.pdfgen import canvas
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, KeepTogether
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
ROOT=Path(__file__).resolve().parents[2]
for name,file in [('Golos','golos-regular.ttf'),('GolosBold','golos-semibold.ttf')]:
 pdfmetrics.registerFont(TTFont(name,str(ROOT/'public/fonts'/file)))
styles={
 'body':ParagraphStyle('body',fontName='Golos',fontSize=9.5,leading=14,textColor=HexColor('#243738'),spaceAfter=5),
 'name':ParagraphStyle('name',fontName='GolosBold',fontSize=23,leading=28,spaceAfter=7,textColor=HexColor('#193b3e')),
 'role':ParagraphStyle('role',fontName='GolosBold',fontSize=13,leading=18,spaceAfter=5,textColor=HexColor('#193b3e')),
 'section':ParagraphStyle('section',fontName='GolosBold',fontSize=12,leading=17,spaceBefore=14,spaceAfter=8,textColor=HexColor('#193b3e'),keepWithNext=True),
 'sub':ParagraphStyle('sub',fontName='GolosBold',fontSize=10,leading=15,spaceBefore=6,spaceAfter=5,keepWithNext=True,textColor=HexColor('#193b3e')),
 'small':ParagraphStyle('small',fontName='Golos',fontSize=9,leading=13,spaceAfter=3,textColor=HexColor('#465e60')),
}
source=(ROOT/'output/resume/resume-llm-nlp.txt').read_text()
# ASCII hyphens for robust PDF text extraction.
source=source.replace('—','-').replace('–','-').replace('·',' / ')
sections={'ПРОФИЛЬ','НАВЫКИ','КОМАНДНЫЙ ОПЫТ','СОБСТВЕННЫЕ ПРОЕКТЫ','СОБСТВЕННЫЕ ЭКСПЕРИМЕНТЫ','ОБРАЗОВАНИЕ И ОБУЧЕНИЕ','ХАКАТОНЫ И СОРЕВНОВАНИЯ'}
story=[]
for i,line in enumerate(source.splitlines()):
 if not line: continue
 if line=='СОБСТВЕННЫЕ ПРОЕКТЫ': story.append(PageBreak())
 kind='body'
 if i==0: kind='name';line='Константин Сизиков'
 elif i==1: kind='role'
 elif i<10: kind='small'
 elif line in sections: kind='section';line=line.capitalize()
 elif line.startswith(('Aide -','Mina Agent -','My Own Code Agent -','Purchase Predictor -','Сибирский государственный','Школа программирования')): kind='sub'
 elif line.startswith(('Стек:','Код:')): kind='small'
 txt=escape(line)
 txt=re.sub(r'(https://[^\s<]+)',r'<link href="\1" color="#245e6c">\1</link>',txt)
 story.append(Paragraph(txt,styles[kind]))
def footer(c,doc):
 c.setStrokeColor(HexColor('#c4cfce'));c.line(42,35,553,35)
 c.setFont('Golos',8);c.setFillColor(HexColor('#607474'));c.drawString(42,22,'Константин Сизиков / Data Scientist & ML Engineer');c.drawRightString(553,22,str(doc.page))
SimpleDocTemplate(str(ROOT/'output/pdf/konstantin-sizikov-ds-ml-llm-nlp.pdf'),pagesize=(595.28,841.89),leftMargin=42,rightMargin=42,topMargin=35,bottomMargin=49,title='Константин Сизиков - Data Scientist / ML Engineer - LLM / NLP',author='Константин Сизиков').build(story,onFirstPage=footer,onLaterPages=footer)
