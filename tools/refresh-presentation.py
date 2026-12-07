from pathlib import Path
import re

root=Path(__file__).resolve().parents[1]
home=root/'src/pages/Home.tsx'
s=home.read_text(encoding='utf-8')
s=s.replace('import Navbar from', 'import { BrandHero, BrandStory } from "@/experience/Experience";\nimport Navbar from',1)
start=s.index('        {/* HERO SECTION */}')
end=s.index('        <LogoStrip />',start)
s=s[:start]+'        <BrandHero />\n\n'+s[end:]
s=s.replace('className="flex-grow bg-[#F8F9FA] text-[#2E384D]"','className="editorial-home flex-grow bg-[#F8F9FA] text-[#2E384D]"')
s=s.replace('<section className="py-24 bg-white', '<section id="focus" className="py-24 bg-white',1)
s=s.replace('        {/* BRANDMINT AI PROGRAMS', '        {/* BRANDMINT AI PROGRAMS')
# Keep every existing content section, while bringing capabilities and programs forward.
sections=list(re.finditer(r'        <section\b[\s\S]*?        </section>',s))
by_id={}
for m in sections:
    match=re.search(r'<section id="([^"]+)"',m.group())
    if match: by_id[match.group(1)]=m.group()
print('Existing section IDs:',list(by_id))
if sections:
    order=['what-we-do','programs','focus','problem','believe','partners','ventures','why','contact']
    # Use exact source order for any sections with nonstandard IDs.
    blocks=[]
    for k in ['what-we-do']:
        if k in by_id: blocks.append(by_id.pop(k))
    blocks.append('        <BrandStory />')
    for k in ['programs','focus','problem','believe','partners','ventures','why','contact']:
        if k in by_id: blocks.append(by_id.pop(k))
    for m in sections:
        if m.group() not in blocks: blocks.append(m.group())
    s=s[:sections[0].start()]+'\n\n'.join(blocks)+s[sections[-1].end():]
home.write_text(s,encoding='utf-8')

palette={'#F8F9FA':'#F5F8F6','#2E384D':'#15251F','#516F90':'#607169','#FF5C35':'#167958','#DF441F':'#105E43','#FF7A59':'#77DCB0','#FFF2EE':'#EAF7EF','#FFDCD3':'#CAE4D5','#CBD6E2':'#D8E3DC','#0D3330':'#102C23','#2D3E50':'#162D25','#FADAE5':'#E3F5EB','#F7C4A5':'#C9EEDC'}
for path in (root/'src').rglob('*'):
    if path.suffix not in ['.tsx','.jsx','.css'] or 'experience' in path.parts:continue
    text=path.read_text(encoding='utf-8')
    for before,after in palette.items():text=text.replace(before,after)
    # Recolor old orange shadows without changing any data or copy.
    text=text.replace('255,92,53','22,121,88').replace('255, 92, 53','22, 121, 88').replace('255, 122, 89','119, 220, 176')
    path.write_text(text,encoding='utf-8')

nav=root/'src/components/sections/Navbar.tsx'
text=nav.read_text(encoding='utf-8').replace('1440px','1280px')
text=text.replace('"fixed top-0 left-0 right-0 z-50', '"brand-nav fixed top-0 left-0 right-0 z-50')
text=text.replace('className="max-w-[1600px]', 'className="max-w-[1440px]')
nav.write_text(text,encoding='utf-8')
app=root/'src/App.tsx'
text=app.read_text(encoding='utf-8').replace('import SEOManager from', 'import { ExperienceEffects } from "./experience/Experience";\nimport SEOManager from',1).replace('<SEOManager />','<SEOManager />\n      <ExperienceEffects />')
app.write_text(text,encoding='utf-8')
main=root/'src/main.tsx'
text=main.read_text(encoding='utf-8').replace('import "./styles/globals.css";','import "./styles/globals.css";\nimport "./experience/experience.css";')
main.write_text(text,encoding='utf-8')
