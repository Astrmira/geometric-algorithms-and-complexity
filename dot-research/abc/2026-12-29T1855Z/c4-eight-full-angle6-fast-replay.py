#!/usr/bin/env python3
"""Exact eight-site strengthened angular exclusion, pinned source and certificate."""
from pathlib import Path
from fractions import Fraction as F
import itertools, math, collections, functools
import sys,json,hashlib
assert __debug__ and len(sys.argv)==3
study=Path(sys.argv[1]).resolve()/"experiments"/"geometry_20261224"
packet=json.loads(Path(sys.argv[2]).read_text())
Cmb=itertools.combinations
W=[215983604105390,247415886053887,247965641867775,1653244581380607,9081999628173343,9081999632367647,9082137067126815]
inds=range(8); edges=list(Cmb(inds,2));tris=sorted(Cmb(inds,3),key=lambda t:(t[2],t[0]));tn={t:i for i,t in enumerate(tris)}; en={t:i for i,t in enumerate(edges)}
qsets=list(Cmb(inds,4))
N=28;ID=84;M=86;K=87
def label(i,j):return en[tuple(sorted((i,j)))]
def parity(t):return sum(a>b for a,b in Cmb(t,2))%2
def code(w,p):return sum((((w>>tn[tuple(sorted(p[i] for i in t))])&1)^parity(tuple(p[i] for i in t)))<<j for j,t in enumerate(tris))
def valid(code):
 for q in qsets:
  zz=[(code>>tn[t])&1 for t in Cmb(q,3)]
  if sum(x!=y for x,y in zip(zz,zz[1:]))>1:return False
 return True
TS=[(p,[(tn[tuple(sorted(p[i] for i in t))],parity(tuple(p[i] for i in t))) for t in tris]) for p in itertools.permutations(inds)]
def tints(graph):
 colors={};parts={}
 for e in graph:
  if e in colors:continue
  colors[e]=0;todo=[e]
  while todo:
   u=todo.pop();parts[u]=e
   for v in graph[u]:
    if v not in colors:colors[v]=1-colors[u];todo.append(v)
    elif colors[v]==colors[u]:raise AssertionError
 return colors,parts
def atlas8(w):
 codes={}
 for p,t in TS:
  v=sum((((w>>i)&1)^s)<<j for j,(i,s) in enumerate(t))
  if valid(v):codes[p]=v
 possible={}
 for a,b in Cmb(inds,2):
  transitions=set()
  for p,v in codes.items():
   i=p.index(a)
   if i==7 or p[i+1]!=b:continue
   q=p[:i]+(b,a)+p[i+2:]
   if q not in codes:continue
   k=min(i,5)
   flag=((v>>tn[k,k+1,k+2])&1)^int(i<6)
   transitions.add((v,label(i,i+1),flag))
  if transitions:possible[a,b]=sorted(transitions)
 key=min(possible,key=lambda p:(len(possible[p]),p))
 return key,possible[key],len(codes)
AT=[atlas8(w) for w in W]
print('projection cases',[(a,len(b),c) for a,b,c in AT],flush=True)
# Get the original chart routine source and conform dimension constants.
src=(study/'verify_seven.py').read_text(encoding='utf-8-sig')
assert hashlib.sha256(src.encode()).hexdigest()=='b269328458ac2cce0fbd997da63ffc416c68b464963c6930f3adce4aef93569c'
tangent=src[src.index('def tangent_rows'):src.index('G0 = F(101, 50)')]
assert tangent.count('def tangent_rows(G):')==1
tangent=tangent.replace('def tangent_rows(G):','def tangent_rows(G,special):')
assert tangent.count('for n in [200, 190, 180, 160, 140, 120, 100, 80, 60, 55, 50]:')==1
tangent=tangent.replace('for n in [200, 190, 180, 160, 140, 120, 100, 80, 60, 55, 50]:','for n in special:')
exec(tangent)
def unit(c):return ((c,1),)
def times(r,fac=-1):return tuple((e,w*fac) for e,w in r)
def diff(i,j):return unit(i)+times(unit(j))
@functools.lru_cache(maxsize=200000)
def form(*args):
    D=math.lcm(*(c.denominator for row in args for j,c in row))
    g=0;v={}
    for row in args:
        for j,c in row:v[j]=v.get(j,0)+c.numerator*(D//c.denominator)
    g=math.gcd(*v.values())
    return tuple(v.get(i,0)//g if g>1 else v.get(i,0) for i in range(88))
one0=unit(87);margin=unit(86)
def make_constants(G):
 global G0,r0,q0,hm,hz,tans,rtans
 G0=F(G);r0=F(math.isqrt((10**8*G0)//1)+1,10**4);q0=(r0+1/r0)/2
 rlow=F(math.isqrt((10**12*r0)//1),10**6)
 def arct_upper(x):return sum((-1)**k*x**(2*k+1)/(2*k+1) for k in range(9))
 pilo=16*sum((-1)**k*F(1,5)**(2*k+1)/(2*k+1) for k in range(8))-4*arct_upper(F(1,239))
 assert pilo>F(314159,100000)
 hm=F(math.ceil(10**6*arct_upper((r0-1)/(2*rlow))/pilo),10**6)
 hz=F(math.ceil(10**6*arct_upper((q0-1)/2)/pilo),10**6)
 assert rlow**2<=r0 and r0**2>G0 and 0<(r0-1)/(2*rlow)<1 and 0<(q0-1)/2<1
 tans=tangent_rows(G0,[n for n in range(20,401,10) if 1/G0<F(n,100)<G0])
 rtans=tangent_rows(r0,[n for n in range(20,301,5) if 1/r0<F(n,100)<r0])
chart=src[src.index('def charts'):src.index('def rankproof')]
# TOKENIZE only the dimension literals, and replace original displacement constants.
import re
chart=re.sub(r'\b(21|42|63|64|65|66|67)\b',lambda m:str({21:28,42:56,63:84,64:85,65:86,66:87,67:88}[int(m[0])]),chart)
chart=chart.replace("F(57, 1000)","hm").replace("F(1, 100)","hz")
chart=chart.replace('for t in [v, w]:\n                base.add', 'for t in [v, w]:\n                for sl,ix in rtans[2:]:\n                    base.add(form(t,times(u,-sl),times(one0,-ix)))\n                    base.add(form(u,times(t,-sl),times(one0,-ix)))\n                base.add')
chart=chart.replace('for h, k in (', 'for sl,ix in tans[2:]:\n                base.add(form(v,times(w,-sl),times(one0,-ix)))\n                base.add(form(w,times(v,-sl),times(one0,-ix)))\n            for h, k in (')
exec(chart)


assert F(packet["G"])==6
make_constants(packet["G"])
assert [(a,len(b),c) for a,b,c in AT]==[((0,6),2,108),((0,5),2,126),((0,1),2,102),((0,1),2,90),((0,6),2,180),((0,2),2,108),((0,3),2,108)]

bykey={}
for c in packet["certs"]:
 key=(c["cls"],int(c["s"]),c["e"],c["bound"],tuple(c["mask"]))
 assert key not in bykey;bykey[key]=c
assert len(bykey)==14
seen=set();terms=0
for cl,(ch,cases,n) in enumerate(AT):
 for w,e,b in cases:
  for mix,rows,arcs in charts(w,e,b):
   key=(cl,w,e,b,tuple(mix))
   assert key in bykey and key not in seen;seen.add(key)
   c=bykey[key]
   assert len(rows)==c["rows"]
   cert=c["cert"];den=int(cert["den"]);assert den>0
   target=[0]*88
   for i,v in cert["weights"]:
    assert type(i)==int and 0<=i<len(rows) and int(v)>0
    ww=int(v)
    for j,a in enumerate(rows[i]):target[j]+=a*ww
    terms+=1
   assert min(target)>=0 and target[87]>=den
   assert [[j,str(v)] for j,v in enumerate(target) if v]==cert["target"]
   print("class",cl,"rows",len(rows),"weights",len(cert["weights"]),flush=True)
assert seen==set(bykey) and terms==672
print("exact full8 enhanced angle exclusion at",packet["G"],"R",r0,"h",hm,"hpair",hz,"charts",len(seen),"weights",terms,flush=True)
