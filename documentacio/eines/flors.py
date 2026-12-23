# La flor de lletres: genera jocs/flor/flors-<nivell>.json (v0.58.0)
#
# Què fa: per a cada nivell busca jocs de lletres (Fàcil 5, Mitjà 6, Difícil 7: el centre i els pètals) amb prou
# paraules conegudes, i per a cada flor guarda:
#   compten = les paraules de documentacio/eines/diccionari-infantil.json (les que coneixen a 6-8 anys) que es poden fer amb les lletres
#             i porten la del centre (al Fàcil, també les curtes de 2 lletres);
#   extra   = totes les altres formes del DISC (plurals, verbs conjugats, paraules rares) que també es poden fer: valen
#             com a ⭐ extra però no compten.
#   parlar  = les que el joc no dona per bones (vegeu PER PARLAR-NE): les mira un adult.
#   temes   = els temes (grups del Fàcil) de la paraula de la flor.
#   g       = el tema (grup) de cada paraula de «compten», en el mateix ordre, separats per espais («-» si no en té): per a l'emoji de la llista.
# Les lletres es poden repetir; la del centre és obligatòria. El punt volat no compta (L·L = LL) i els accents tampoc.
#
# Necessita el DISC (Diccionari Informatitzat de l'Scrabble en Català, de Joan Montané, llicència GPLv3 o CC-BY-SA 3.0):
# https://diccionari.totescrable.cat/baixades/ → DISC2-LP.zip (fitxer DISC2-LP.txt). No va al repositori.
# Ús, des de l'arrel del projecte:   python3 documentacio/eines/flors.py /camí/a/DISC2-LP.txt
# El resultat és el mateix cada vegada (random.seed fix). Si canvieu diccionari-infantil.json, torneu-lo a executar.
import json,unicodedata,collections,random,sys,os
ARREL=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
if len(sys.argv)<2: sys.exit('Ús: python3 documentacio/eines/flors.py <camí a DISC2-LP.txt>')
D=set(w.replace('·','') for w in open(sys.argv[1],encoding='utf-8').read().split())
def clau(w):
    w=w.replace('·','').upper().replace('Ç','\x01'); w=''.join(c for c in unicodedata.normalize('NFD',w) if unicodedata.category(c)!='Mn'); return w.replace('\x01','Ç')
d=json.load(open(os.path.join(ARREL,'documentacio','eines','diccionari-infantil.json'),encoding='utf-8'))
forms=collections.defaultdict(list)
for t,ws in d['temes'].items():
    for w in ws:
        if w not in forms[clau(w)]: forms[clau(w)].append(w)
curtes={clau(w):w for w in d['curtes']}
K=sorted(forms)
Dl=sorted(w for w in D if len(w)>=3)
NIV={'facil':(5,(8,22)),'mitja':(6,(12,28)),'dificil':(7,(18,40))}
def paraules(L,c,niv):
    comp=[k for k in K if c in k and set(k)<=L]
    if niv=='facil': comp+= [k for k in sorted(curtes) if c in k and set(k)<=L]
    return comp
def extra(L,c,comp):
    s=set(comp)
    return sorted(w for w in Dl if c in w and set(w)<=L and w not in s)

random.seed(26)
QUANTES={'facil':130,'mitja':80,'dificil':50}
GRUPS={'animals':['animals'],'persones':['persones','cos'],'casa':['casa','roba'],'menjar':['menjar','fruita'],'natura':['natura'],'escola':['escola','ciutat','jocs']}
temaDe=collections.defaultdict(set)
for t,ws in d['temes'].items():
    for w in ws: temaDe[clau(w)].add(t)
# PER PARLAR-NE: paraules que existeixen però que el joc no dona per bones (paraulotes, paraules que fan mal o sexistes,
# violència, armes, drogues, alcohol i tabac). No van a «extra» sinó a «parlar»: si un infant les escriu, el joc li diu que
# en parli amb un adult i les apunta a 📝, on l'adult decideix. Paraules senceres (LLETGES) i arrels (ARRELS, amb totes
# les formes que en surten); EXCEPCIONS = formes que comencen igual però no hi tenen res a veure.
import re
LLETGES=set("""CACA CAGAR MERDA PIXA PIXAR PIXO PIXES PIXEN PIXAT PEDO PET PETS CUL CULS CULA CULAR CULARA CULARE CULAREU CULAT
CULAU CULET COLLONS POLLA POLLES PUTA PUTES PUTO PITO TITA TITES CONY CONYS FOTRE FOT FOTUT FOTUDA MAMELLA MAMELLES TETA TETES
PISSA SEXE PENI PENIANA MATAR MATA MATO MATEN MATEM MATES MATAM MATAT MATATS MATAS MATADOR MATADORA MORT MORTA ARMA ARMES ARM
ARMAR ARMAT ARMATS ARMADA BOMBA BOMBAR BALA ASSASSI ASSASSINO CRIM CRIMS GUERRA TANC TANCS PEGAR CABRO GORDA NAN NANS ROM GIN
PORCA TABAC DROGA DROG DROGO DROGAR DROGADA ODIAR""".split())
ARRELS="CAG MERD PIX PUTA PUTE COLLON MAMELL VAGIN PENIS SEXUAL ASSASS METRALL SEGREST TORTUR GUERREG GUERRER VERINA DROGAR DROGAT MATARA MATARE MATARI MATASS MATESS BOMBARA BOMBARE BORRATX CERVES VODKA WHISK CIGARRET IMBECIL IDIOT ESTUPID SUBNORMAL MARIC FURCI BAGASS MEUCA PENDON XARNEG".split()
EXCEPCIONS=set("PIXEL PIXELS MATARRADA MATASSA MATASSER MATASSERS".split())
def perParlar(w):
    if w in EXCEPCIONS: return False
    return w in LLETGES or any(w.startswith(a) for a in ARRELS)
def grups(L,comp,c):
    pan=[k for k in comp if set(k)==L]
    g=set()
    for k in pan:
        for nom,ts in GRUPS.items():
            if temaDe[k]&set(ts): g.add(nom)
    return sorted(g),pan
for niv,(n,(lo,hi)) in NIV.items():
    best={}
    for k in K:
        L=frozenset(k)
        if len(L)!=n or L in best: continue
        b=None
        for c in sorted(L):
            comp=paraules(L,c,niv); nc=len([x for x in comp if len(x)>=3])
            if lo<=nc<=hi and (b is None or nc>b[0]): b=(nc,c)
        if b: best[L]=b
    pool=list(best.items()); tri=[]; usat=collections.Counter()
    while len(tri)<QUANTES[niv] and pool:
        def score(it):
            L,(nc,c)=it
            sol=max([len(L&T)/len(L|T) for T,_ in tri] or [0])
            return nc*0.5 - 20*sol - 1.5*usat[c]
        pool.sort(key=score,reverse=True)
        it=pool.pop(0); tri.append(it); usat[it[1][1]]+=1
    flors=[]
    for L,(nc,c) in tri:
        comp=paraules(L,c,niv); g,pan=grups(L,comp,c)
        tot=extra(L,c,comp)
        ex=[w for w in tot if not perParlar(w)]
        parlar=[w for w in tot if perParlar(w)]
        disp=[sorted(forms[k]) if k in forms else [curtes[k]] for k in comp]
        disp.sort(key=lambda f:(len(clau(f[0])),clau(f[0])))
        f={'c':c,'p':''.join(sorted(L-{c})),'compten':['/'.join(x) for x in disp],'extra':' '.join(ex)}
        if parlar: f['parlar']=' '.join(parlar)
        f['g']=' '.join(','.join(nom for nom,ts in GRUPS.items() if temaDe[clau(x[0])]&set(ts)) or '-' for x in disp)
        if g: f['temes']=g
        flors.append(f)
    nc=[len(f['compten']) for f in flors]; ne=[len(f['extra'].split()) for f in flors]
    s=json.dumps({'_info':"La flor de lletres: flors del nivell. c = lletra del centre, p = pètals, compten = paraules conegudes (formes iguals sense accent, separades per /), extra = altres paraules del DISC (Diccionari Informatitzat de l'Scrabble en Català, de Joan Montané, llicència GPLv3 o CC-BY-SA 3.0) que també valen, parlar = paraules que existeixen però que el joc no dona per bones (en parlen amb un adult), g = tema de cada paraula de compten (per a l'emoji). Fet amb documentacio/eines/flors.py.",'flors':flors},ensure_ascii=False,separators=(',',':'))
    open(os.path.join(ARREL,'jocs','flor',f'flors-{niv}.json'),'w',encoding='utf-8').write(s)
    tc=collections.Counter(t for f in flors for t in f.get('temes',[]))
    print(niv,len(flors),'compten',min(nc),'-',max(nc),'extra',min(ne),'-',max(ne),'mida',len(s.encode())//1024,'KB','temes',dict(tc))
