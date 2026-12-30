#!/usr/bin/env python3
"""Exact eight-site strengthened angular exclusion, pinned source and certificate."""
from pathlib import Path
from fractions import Fraction as F
import itertools, math, collections, functools
import sys,json,hashlib
assert __debug__ and len(sys.argv)>=4
study=Path(sys.argv[1]).resolve()/"experiments"/"geometry_20261224"
G=sys.argv[2]
import lzma,base64
mf=Path(sys.argv[3]).resolve()
assert mf.is_file() and "--partial" not in sys.argv
partial=False
packet={'G':G,'certs':[]}
M0=json.loads(mf.read_text())
assert M0['format']=='c4-angle-cycle-xz-chunks-1' and F(M0['G'])==F(G)
assert sorted(z['cls'] for z in M0['charts'])==list(range(7))
records={};names=set()
for m in M0['charts']:
 cl=m['cls'];assert cl not in records;parts=[]
 for h in m['parts']:
  n=h['file'];assert type(n)==str and Path(n).name==n and n not in names;names.add(n)
  data=(mf.parent/n).read_bytes()
  assert 0<len(data)<=48000 and len(data)==h['bytes'] and hashlib.sha256(data).hexdigest()==h['sha256']
  parts.append(data)
 enc=base64.b64decode(b''.join(parts),validate=True)
 assert len(enc)==m['xz_bytes'] and hashlib.sha256(enc).hexdigest()==m['xz_sha256']
 raw=lzma.decompress(enc)
 assert len(raw)==m['raw_bytes'] and hashlib.sha256(raw).hexdigest()==m['raw_sha256']
 rr={}
 for line in raw.splitlines():
  r=json.loads(line)
  assert r['kind'] in ('leaf','branch') and r['path'] not in rr
  rr[r['path']]=r
 assert len(rr)==m['records']
 assert sum(r['kind']=='leaf' for r in rr.values())==m['leaves']
 assert sum(r['kind']=='branch' for r in rr.values())==m['splits']
 records[cl]=rr
holes=[]
branchpack=[]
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
 cases=possible[key];assert len(cases)==2
 a,b=key;seen=set()
 def trans(p,v):
  i=p.index(a);k=min(i,5)
  return (v,label(i,i+1),((v>>tn[k,k+1,k+2])&1)^int(i<6))
 for p,v in codes.items():
  i=p.index(a)
  if i==7 or p[i+1]!=b:continue
  q=p[:i]+(b,a)+p[i+2:]
  if q not in codes:continue
  pp=q[::-1];assert pp in codes
  r,t=trans(p,v),trans(pp,codes[pp])
  assert r in cases and t in cases and r!=t
  seen.add((r,t))
 assert len(seen)==2
 return key,cases,len(codes)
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



def mkcomp(code):
 sig={t:1 if (code>>tn[t])&1 else -1 for t in tris};rank={}
 for t in tris:
  a,b,c=t;names=[label(a,b),label(a,c),label(b,c)][::sig[t]]
  for i,j in Cmb(names,2):rank[i,j]=1;rank[j,i]=0
 def inscribed(a,b,j,off):
  i,k=label(a,j),label(b,j)
  if rank[k,i]:i,k=k,i
  return one0+diff(off+i,off+k) if a<j<b else diff(off+k,off+i)
 out={}
 for off in (0,28,56):
  comp=[]
  for a,b,c in tris:
   A=[(label(a,b),inscribed(a,b,c,off)),(label(a,c),inscribed(a,c,b,off)),(label(b,c),inscribed(b,c,a,off))]
   for (i,u),(j,v) in Cmb(A,2):
    row=u+times(v)
    comp.append((i,j,row))
  out[off]=comp
 return out
assert F(packet["G"])>=F(13,2)
make_constants(packet["G"])
assert [(a,len(b),c) for a,b,c in AT]==[((0,6),2,108),((0,5),2,126),((0,1),2,102),((0,1),2,90),((0,6),2,180),((0,2),2,108),((0,3),2,108)]
# Physical reversal of the covector interchanges the two transition charts, so
# the first chart of each pair is necessary for any actual realization.
def sinc_bounds(x):
 if not x:return F(1),F(1)
 assert 0<x<F(314159,100000)
 hi=sum((-1)**k*x**(2*k)/math.factorial(2*k+1) for k in range(9))
 lo=hi-x**18/math.factorial(19)
 assert lo>0 and lo<=hi
 return lo,hi
@functools.lru_cache(None)
def ratio_coeff(s):
 assert s>1
 if s*s-4*s+1<=0:return F(1)
 N=128;hi=F(355,113)/(s+1)
 assert s*hi<F(314159,100000)
 best=F(1)
 for j in range(N):
  a=hi*j/N;b=hi*(j+1)/N
  l=sinc_bounds((s-1)*b)[0];u=sinc_bounds(s*a)[1]*sinc_bounds(a)[1]
  best=min(best,l*l/u)
 return best
terms=0;leaves=0;splits=0
# Shared immutable base rows with a small per-path suffix; indexing is identical
# to literal base + suffix concatenation, but avoids copying >220k references
# at every branch.
class RowBank:
 def __init__(self,base,extra=()):
    self.base=base;self.extra=tuple(extra)
 def __len__(self):return len(self.base)+len(self.extra)
 def __getitem__(self,i):
    if i<len(self.base):return self.base[i]
    return self.extra[i-len(self.base)]
 def __add__(self,extra):return RowBank(self.base,self.extra+tuple(extra))
def checkcert(rows,cert):
 global terms,leaves
 den=int(cert["den"]);target=[0]*88
 co=cert.get("coord",87)
 assert den>0 and co in (86,87)
 for i,v in cert["weights"]:
  assert type(i)==int and 0<=i<len(rows) and int(v)>0
  ww=int(v)
  for j,a in enumerate(rows[i]):
   if a:target[j]+=a*ww
  terms+=1
 assert min(target)>=0 and target[co]>=den
 assert [[j,str(v)] for j,v in enumerate(target) if v]==cert["target"]
 leaves+=1
def walk(rows,arcs,comps,c,path,seenb,seenl):
 global splits
 if path in c["bank"]:
  assert path not in seenl and path not in c["branches"];seenl.add(path)
  checkcert(rows,c["bank"][path]);return
 if path not in c["branches"]:
  if partial:holes.append((c["cls"],path));return
  raise AssertionError(("missing exact subtree",c["cls"],path))
 assert path not in seenb;seenb.add(path);splits+=1
 kind,*arg=c['branches'][path]
 if kind in ('cycle','cycle_prefix'):
  off,C=arg;assert off in (0,28,56) and len(C)>=2
  arcs0=[];children=[]
  for ci,sg in C:
   assert type(ci)==int and 0<=ci<len(comps[off]) and sg in (-1,1)
   i,j,row=comps[off][ci]
   if sg==1:arcs0.append((j,i))
   else:arcs0.append((i,j));row=times(row)
   children.append([form(row)])
  starts=[a for a,b in arcs0];ends=[b for a,b in arcs0]
  assert len(set(starts))==len(C) and sorted(starts)==sorted(ends)
  D=dict(arcs0);v=starts[0];seen=set()
  while v not in seen:seen.add(v);v=D[v]
  assert v==starts[0] and len(seen)==len(C)
  prefix=[]
  for i,rr in enumerate(children):
   walk(rows+prefix+rr,arcs,comps,c,path+'.'+str(i),seenb,seenl)
   if kind=='cycle_prefix':prefix=prefix+[tuple(-q for q in rr[0])]
  return

 if kind in ('sine_cycle_prefix','sine_cycle_prefix_tight'):
  off,C,P,S=arg
  assert type(off)==int and off in (0,28,56)
  k=len(C)
  assert k>=3 and len(set(C))==k and all(type(j)==int and 0<=j<28 for j in C)
  assert len(P)==k and all(type(j)==int for j in P) and sorted(P)==list(range(k))
  assert len(S)==k and all(type(j)==int and j in (0,1) for j in S)
  code=int(c['s'])
  sig={t:1 if (code>>tn[t])&1 else -1 for t in tris};rank={}
  for t in tris:
   a,b,d=t;names=[label(a,b),label(a,d),label(b,d)][::sig[t]]
   for i,j in Cmb(names,2):rank[i,j]=1;rank[j,i]=0
  def ins(a,b,j):
   i,l=label(a,j),label(b,j)
   if rank[l,i]:i,l=l,i
   return one0+diff(off+i,off+l) if a<j<b else diff(off+l,off+i)
  N=[];D=[]
  for e,f in zip(C,C[1:]+C[:1]):
   a,b=edges[e],edges[f]
   assert len(set(a)&set(b))==1
   tr=set(a)|set(b);assert len(tr)==3
   N.append(ins(*b,next(iter(tr-set(b)))))
   D.append(ins(*a,next(iter(tr-set(a)))))
  rr=[]
  for i in range(k):
   alpha=N[i];beta=D[P[i]]
   if S[i]:beta=one0+times(beta)
   rr.append(form(alpha,times(beta)))
   if kind!='sine_cycle_prefix_tight' or P[i]!=i or S[i]:rr.append(form(one0,times(alpha),times(beta)))
  prefix=[]
  for i,q in enumerate(rr):
   walk(rows+prefix+[q],arcs,comps,c,path+'.'+str(i),seenb,seenl)
   prefix.append(tuple(-x for x in q))
  return
 assert kind=='ratio'
 k,sg,s,d=arg;s,d=F(s),F(d)
 assert type(k)==int and 0<=k<len(arcs) and sg in (0,1) and s>1 and 0<d<F(1,2)
 zz=F(355,113)*d;assert zz<F(1571,1000)
 high=sum((-1)**j*zz**(2*j+1)/math.factorial(2*j+1) for j in range(9))
 assert high**2<ratio_coeff(s)*G0/s*((s-1)/(G0-1))**2
 u,v,z=arcs[k]
 if sg:u,v=v,u
 row=u+times(v,-s)
 children=[[form(row)]]+[[form(times(row)),form(times(z),times(one0,2*(j+d))),form(z,times(one0,-2*(j+1-d)))] for j in range(-2,2)]
 for i,rr in enumerate(children):walk(rows+rr,arcs,comps,c,path+"."+str(i),seenb,seenl)
for cl,(ch,cases,n) in enumerate(AT):
 w,e,b=cases[0]
 for mix,rows,arcs in charts(w,e,b):
  rr=records[cl]
  c={"s":str(w),"cls":cl,"bank":{p:r["cert"] for p,r in rr.items() if r["kind"]=="leaf"},"branches":{p:r["branch"] for p,r in rr.items() if r["kind"]=="branch"}}
  before=(leaves,splits,terms,len(holes))
  seenb=set();seenl=set()
  walk(RowBank(rows),arcs,mkcomp(w),c,"root",seenb,seenl)
  assert seenb==set(c["branches"]) and seenl==set(c["bank"]),("unreachable record",cl,set(c["branches"])-seenb,set(c["bank"])-seenl)
  print("class",cl,"rows",len(rows),"leaves",leaves-before[0],"splits",splits-before[1],"weights",terms-before[2],"open nodes",len(holes)-before[3],flush=True)
if holes:
 print("PARTIAL only: exact leaves",leaves,"splits",splits,"weights",terms,"open nodes",len(holes),"no global lower bound claimed",flush=True)
 if not partial:raise AssertionError("Missing branches")
else:
 print("exact full8 nonlinear exclusion at",packet["G"],"R",r0,"h",hm,"hpair",hz,"paired chart representatives",len(AT),"leaves",leaves,"splits",splits,"weights",terms,flush=True)
