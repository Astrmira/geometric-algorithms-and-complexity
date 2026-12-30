#!/usr/bin/env python3
"""Exact eight-site strengthened angular exclusion, pinned source and certificate."""
from pathlib import Path
from fractions import Fraction as F
import itertools, math, collections, functools
import sys,json,hashlib
sys.path.insert(0,"/tmp/c4-slope-magnitude-final")
from magnitude import slope_rows as magnitude_sparse
sys.path.insert(0,"/tmp/c4-mean-gap-final")
from mean_gap import support_rows as mean_support_sparse,mean_rows as mean_branch_sparse
sys.path.insert(0,"/tmp/c4-raw-amplitude-final")
from amplitude import amplitude_rows as amplitude_sparse
from phase_box import box_rows as phase_box_sparse
sys.path.insert(0,"/tmp/c4-sine-product-box-final")
from sine_product_box_v2 import choose as choose_sine_box, verify_box as verify_sine_box
sys.path.insert(0,"/tmp/c4-sine-log-support-final")
from log_support import numeric_choose as choose_sine_log,verify_support as verify_sine_log
sys.path.insert(0,"/tmp/c4-slope-cone-final")
from joint_cone import choose_joint as choose_slope_joint,thresholds as slope_joint_thresholds
from coupled_cone import choose_coupled as choose_slope_coupled,threshold_pack as slope_coupled_thresholds
sys.path.insert(0,"/tmp/c4-reciprocal-parameter-box-final")
from parameter_box import choose as choose_reciprocal_box,thresholds as reciprocal_box_thresholds
sys.path.insert(0,"/tmp/c4-axis-order-cone-final")
from joint_axis_order import choose as choose_joint_axis_order,verify_cover as verify_joint_axis_order
from axis_universal import universal as joint_axis_universal
from amplitude_axis_order import choose as choose_amplitude_axis_order,verify_cover as verify_amplitude_axis_order,universal as amplitude_axis_universal







assert __debug__ and len(sys.argv)>=4
study=Path(sys.argv[1]).resolve()/"experiments"/"geometry_20261224"
G=sys.argv[2]

import re
partial=True;packet={'G':G,'certs':[]};records={}
for arg in sys.argv[3:]:
    path=Path(arg);m=re.search(r'class(\d+)',path.name);assert m
    cl=int(m.group(1));assert 0<=cl<7 and cl not in records
    data={}
    for line in path.read_text().splitlines():
       r=json.loads(line)
       if r['kind'] not in ('leaf','branch'):continue
       p=r['path']
       if p in data:assert data[p]==r
       data[p]=r
    records[cl]=data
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
del TS
import gc;gc.collect()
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



from fractions import Fraction as F
from functools import lru_cache
import math
@lru_cache(None)
def a_small(x):
    assert 0<=x<=F(1,2)
    lo=sum((-1)**j*x**(2*j+1)/(2*j+1) for j in range(24))
    return lo,lo+x**49/49
_sp_a,_sp_b=a_small(F(1,5));_sp_c,_sp_d=a_small(F(1,239));_SP_D=10**28
P0=F(((16*_sp_a-4*_sp_d)*_SP_D).__floor__(),_SP_D);P1=F(((16*_sp_b-4*_sp_c)*_SP_D).__ceil__(),_SP_D)
@lru_cache(None)
def atan(x):
    if x>1:
        a,b=atan(1/x);return P0/2-b,P1/2-a
    if x>F(1,2):
        a,b=atan((1-x)/(1+x));return P0/4-b,P1/4-a
    return a_small(x)
def angle(m):
    if m<0:a,b=angle(-m);return 1-b,1-a
    a,b=atan(m);return F(1,2)+a/P1,F(1,2)+b/P0


@lru_cache(None)
def support(R,l,m):
 R,l,m=F(R),F(l),F(m);assert R>1 and l>=0 and m>=0 and l+m>0
 def P(t):
    u=t*t
    return -R*(l+m*R)*u*u+(m-l)*(R**3-1)*u+R*(l*R+m)
 lo=F(0);hi=F(1)
 while P(hi)>0:hi*=2
 for _ in range(72):
    z=(lo+hi)/2
    if P(z)>0:lo=z
    else:hi=z
 assert P(lo)>=0 and P(hi)<=0
 H=l*(atan(R*hi)[1]-atan(lo)[0])+m*(atan(hi)[1]-atan(lo/R)[0])
 H/=P0
 return F(math.ceil(10**6*H),10**6)

@functools.lru_cache(None)
def universal_support_rows(R):
 out=[]
 for i in range(28):
    U=diff(28+i,i)+diff(87,84);V=diff(56+i,i)+diff(87,85)
    for l,m in ((1,1),(1,2),(2,1),(1,4),(4,1),(1,8),(8,1),(2,3),(3,2)):
       w=times(U,l)+times(V,-m);H=support(R,l,m)
       out.append(form(w,times(one0,-H)));out.append(form(times(w),times(one0,-H)))
 assert len(out)==504
 return out


@lru_cache(None)
def mixed_support(R,l,n):
 R,l,n=F(R),F(l),F(n);assert R>1 and l>=n>=0 and l>0
 def P(t):
    u=t*t
    return -R*(l-n*R)*u*u+(-n-l)*(R**3-1)*u+R*(l*R-n)
 lo=F(0);hi=F(1)
 assert P(lo)>0 and P(hi)<0
 for _ in range(72):
    z=(lo+hi)/2
    if P(z)>0:lo=z
    else:hi=z
 assert P(lo)>=0 and P(hi)<=0
 H=l*(atan(R*hi)[1]-atan(lo)[0])-n*(atan(lo)[0]-atan(hi/R)[1])
 H/=P0
 return F(math.ceil(10**6*H),10**6)


@functools.lru_cache(None)
def universal_mixed_rows(R):
 out=[]
 for i in range(28):
    U=diff(28+i,i)+diff(87,84);V=diff(56+i,i)+diff(87,85)
    for l,n in ((1,1),(2,1),(3,1),(4,1),(8,1),(3,2),(4,3)):
       H=mixed_support(R,l,n)
       w=times(U,l)+times(V,n);out.append(form(w,times(one0,-H)));out.append(form(times(w),times(one0,-H)))
       if l!=n:
          w=times(U,n)+times(V,l);out.append(form(w,times(one0,-H)));out.append(form(times(w),times(one0,-H)))
 assert len(out)==728
 return out

@functools.lru_cache(None)
def common_order(code):
 graph=[{i} for i in range(28)]
 for a,b,c in tris:
    ss=1 if (code>>tn[a,b,c])&1 else -1
    seq=[label(a,b),label(a,c),label(b,c)][::ss]
    for i,j in Cmb(seq,2):graph[i].add(j)
 for pivot in range(28):
    for i in range(28):
       if pivot in graph[i]:graph[i].update(graph[pivot])
 assert all(not (j in graph[i] and i in graph[j]) for i,j in Cmb(range(28),2))
 return graph
def new_rows(kind,arg,code):
 order=common_order(code)
 def ordered(C,n):
    assert len(C)==n and len(set(C))==n and all(type(i)==int and 0<=i<28 for i in C)
    assert all(j in order[i] for i,j in Cmb(C,2))
 if kind=='displacement_prefix':
    u,v,s,C=arg
    assert (u,v) in ((0,28),(0,56),(28,56)) and s in (-1,1) and len(C) in (3,4)
    ordered(C,len(C))
    H=[times(diff(v+i,u+i),s) for i in C]
    if len(C)==3:return [form(H[0]),form(times(H[1])),form(H[2])]
    return [form(H[i],times(H[j])) for i in (0,2) for j in (1,3)]
 if kind in ('mid_sign_prefix','mid_side_prefix'):
    i,s=arg;assert type(i)==int and 0<=i<28 and s in (-1,1)
    z=unit(i);first=form(times(z+times(one0,F(-1,2)),s))
    if kind=='mid_sign_prefix':
       return [first,form(times(unit(28+i)+unit(56+i)+times(one0),-s))]
    return [first,form(times(diff(28+i,i),-s)),form(times(diff(56+i,i),-s))]
 assert kind=='mid_fold_prefix'
 C,t,s=arg;ordered(C,3);assert t in (-1,1) and s in (-1,1)
 e=C[0] if t==1 else C[-1]
 rr=[form(times(unit(e)+times(one0,F(-1,2)),t))]
 for i,sg in zip(C,(s,-s,s)):
    rr.append(form(times(unit(28+i)+unit(56+i)+times(unit(i),-2),sg)))
 return rr


def joint_axis_order_rows(code,vertical,bound,selected):
 verify_joint_axis_order(code,vertical,bound,selected);rr=[]
 for t,i,j,a in selected:
    if t==0:
       args=[times(one0,-F(a,2))]
       if i!=28:args.append(unit(i))
       if j!=28:args.append(times(unit(j)))
       rr.append(form(*args))
    else:
       # Desired j*(theta_plus-theta_minus-shift_plus+shift_minus)>=0.
       rr.append(form(times(unit(28+i),-j),times(unit(56+i),j),times(unit(84),j),times(unit(85),-j)))
 return rr


def amplitude_axis_order_rows(code,vertical,bound,selected):
 verify_amplitude_axis_order(code,vertical,bound,selected);rr=[];U=r0-1/r0;assert U>0
 def D(i):return diff(28+i,56+i)+diff(85,84)
 for t,i,j,a,p,q in selected:
    if t==0:
       args=[times(one0,-F(a,2))]
       if i!=28:args.extend([unit(i),times(D(i),F(p)/U)])
       if j!=28:args.extend([times(unit(j)),times(D(j),F(q)/U)])
       rr.append(form(*args))
    else:rr.append(form(times(D(i),-j)))
 return rr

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
 if kind=='amplitude_axis_universal':
    assert not arg;code0=int(c['s']);v0=int(c['e']);b0=int(c['bound'])
    S=amplitude_axis_universal(code0,v0,b0);rr=amplitude_axis_order_rows(code0,v0,b0,S)
    walk(rows+rr,arcs,comps,c,path+'.0',seenb,seenl);return
 if kind=='amplitude_axis_order_prefix':
    (S,)=arg;rr=amplitude_axis_order_rows(int(c['s']),int(c['e']),int(c['bound']),S);prefix=[]
    for j,q in enumerate(rr):
       walk(rows+prefix+[q],arcs,comps,c,path+'.'+str(j),seenb,seenl)
       prefix.append(tuple(-z for z in q))
    return
 if kind=='joint_axis_universal':
    assert not arg;code0=int(c['s']);v0=int(c['e']);b0=int(c['bound'])
    S=joint_axis_universal(code0,v0,b0);rr=joint_axis_order_rows(code0,v0,b0,S)
    walk(rows+rr,arcs,comps,c,path+'.0',seenb,seenl);return
 if kind=='joint_axis_order_prefix':
    (S,)=arg;rr=joint_axis_order_rows(int(c['s']),int(c['e']),int(c['bound']),S);prefix=[]
    for j,q in enumerate(rr):
       walk(rows+prefix+[q],arcs,comps,c,path+'.'+str(j),seenb,seenl)
       prefix.append(tuple(-z for z in q))
    return
 if kind=='reciprocal_parameter_prefix':
    i,j,RL,RH,B=arg
    assert type(i)==type(j)==int and 0<=i<28 and 0<=j<28 and i!=j and i!=c['e'] and j!=c['e']
    RL,RH=F(RL),F(RH);assert 1<RL<RH and RL*RL<F(10)<G0<RH*RH
    T=reciprocal_box_thresholds(RL,RH,B);rr=[]
    for h,f,l,u in T:
       a=unit(28*f+(i,j)[h])
       rr.append(form(a,times(one0,-l)))
       rr.append(form(times(one0,u),times(a)))
    prefix=[]
    for z,q in enumerate(rr):
       walk(rows+prefix+[q],arcs,comps,c,path+'.'+str(z),seenb,seenl)
       prefix.append(tuple(-x for x in q))
    return
 if kind=='slope_coupled_prefix':
    RL,RH,pack=arg;RL,RH=F(RL),F(RH);assert 1<RL<RH and RL*RL<F(10)<G0<RH*RH
    A=RL+1/RL;B=RH+1/RH
    T=slope_coupled_thresholds(8,int(c['e']),int(c['bound']),A,B,pack);rr=[]
    for f,i,s,t in T:
       a=unit(28*f+i)
       rr.append(form(times(one0,t),times(a)) if s==1 else form(a,times(one0,-t)))
    prefix=[]
    for j,q in enumerate(rr):
       walk(rows+prefix+[q],arcs,comps,c,path+'.'+str(j),seenb,seenl)
       prefix.append(tuple(-x for x in q))
    return
 if kind=='slope_joint_prefix':
    assert len(arg)==1
    T=slope_joint_thresholds(8,3,int(c['e']),arg[0]);rr=[]
    for f,i,s,t in T:
       a=unit(28*f+i)
       rr.append(form(times(one0,t),times(a)) if s==1 else form(a,times(one0,-t)))
    prefix=[]
    for j,q in enumerate(rr):
       walk(rows+prefix+[q],arcs,comps,c,path+'.'+str(j),seenb,seenl)
       prefix.append(tuple(-x for x in q))
    return
 if kind in ('amplitude_prefix','phase_box_prefix'):
    i,j,k=arg[:3];RL,RH=map(F,arg[-2:])
    assert all(type(z)==int for z in (i,j,k)) and 0<=i<28 and 0<=j<28 and i!=j and k in (0,1)
    order=common_order(int(c["s"]));assert (j in order[i] if k==0 else i in order[j])
    assert 1<RL<RH and RL*RL<F(10)<G0<RH*RH
    rr=[form(q) for q in (amplitude_sparse(*arg) if kind=='amplitude_prefix' else phase_box_sparse(*arg))]
    prefix=[]
    for z,q in enumerate(rr):
       walk(rows+prefix+[q],arcs,comps,c,path+'.'+str(z),seenb,seenl)
       prefix.append(tuple(-w for w in q))
    return

 if kind=='mean_prefix':
    i,j,k,sg,m=arg;assert type(i)==type(j)==int and 0<=i<28 and 0<=j<28 and i!=j and k in (0,1) and sg in (-1,1)
    order=common_order(int(c["s"]));assert (j in order[i] if k==0 else i in order[j])
    rr=[form(q) for q in mean_branch_sparse(i,j,k,sg,m,(r0+1/r0)/2)];prefix=[]
    for z,q in enumerate(rr):
       walk(rows+prefix+[q],arcs,comps,c,path+'.'+str(z),seenb,seenl)
       prefix.append(tuple(-x for x in q))
    return

 if kind=='magnitude_prefix':
    i,sg,m,p,q,RL,RH=arg;RL,RH=F(RL),F(RH)
    assert type(i)==int and 0<=i<28 and i!=c["e"]
    assert 1<=RL<RH and RL*RL<F(10)<G0<RH*RH
    rr=[form(q0) for q0 in magnitude_sparse(i,sg,m,p,q,RL,RH)]
    prefix=[]
    for j,row in enumerate(rr):
       walk(rows+prefix+[row],arcs,comps,c,path+'.'+str(j),seenb,seenl)
       prefix.append(tuple(-v for v in row))
    return

 if kind=='mixed_lazy':
    (items,)=arg
    assert 0<len(items)<=10
    allowed=set((x,y) for l,n in ((1,1),(2,1),(3,1),(4,1),(8,1),(3,2),(4,3)) for x,y in ((l,n),(n,l)))
    rr=[]
    for i,l,n,sg in items:
       assert type(i)==int and 0<=i<28 and (l,n) in allowed and sg in (-1,1)
       U=diff(28+i,i)+diff(87,84);V=diff(56+i,i)+diff(87,85)
       H=mixed_support(r0,max(l,n),min(l,n))
       rr.append(form(times(times(U,l)+times(V,n),sg),times(one0,-H)))
    walk(rows+rr,arcs,comps,c,path+'.0',seenb,seenl)
    return
 if kind=='mixed_support':
    assert not arg
    walk(rows+universal_mixed_rows(r0),arcs,comps,c,path+'.0',seenb,seenl)
    return
 if kind=='raw_support':
    assert not arg
    walk(rows+universal_support_rows(r0),arcs,comps,c,path+'.0',seenb,seenl)
    return
 if kind=='raw_wedge':
    (i,)=arg;assert type(i)==int and 0<=i<28 and r0>1
    U=diff(28+i,i)+diff(87,84);V=diff(56+i,i)+diff(87,85)
    A=form(U,times(V,r0));B=form(times(V),times(U,-r0))
    for child,rr in enumerate(([A,B],[tuple(-a for a in A),tuple(-a for a in B)])):
       walk(rows+rr,arcs,comps,c,path+'.'+str(child),seenb,seenl)
    return
 if kind=='ortho_pair':
    i,j,k=arg
    assert type(i)==type(j)==int and 0<=i<28 and 0<=j<28 and i!=j and k in (0,1)
    order=common_order(int(c['s']))
    assert (j in order[i] if k==0 else i in order[j])
    U=form(diff(j,i),times(one0,F(k)-F(1,2)))
    V=form(diff(28+j,56+i),times(one0,F(k)-F(1,2)),times(unit(84)),unit(85))
    for child,rr in enumerate(([U,V],[tuple(-a for a in U),tuple(-a for a in V)])):
       walk(rows+rr,arcs,comps,c,path+'.'+str(child),seenb,seenl)
    return
 if kind in ('displacement_prefix','mid_sign_prefix','mid_side_prefix','mid_fold_prefix'):
    rr=new_rows(kind,arg,int(c['s']));prefix=[]
    for i,q in enumerate(rr):
       walk(rows+prefix+[q],arcs,comps,c,path+'.'+str(i),seenb,seenl)
       prefix.append(tuple(-x for x in q))
    return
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

 if kind in ('sine_cycle_prefix','sine_cycle_prefix_tight','sine_box_prefix','sine_log_prefix'):
  if kind=='sine_log_prefix':off,C,swap,L,T=arg;P=list(range(len(C)));S=[0]*len(C)
  elif kind=='sine_box_prefix':off,C,swap,L,U,S=arg;P=list(range(len(C)))
  else:off,C,P,S=arg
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
  if kind=='sine_log_prefix':
   assert type(swap)==int and swap in (0,1) and len(L)==len(T)==k and all(len(t)==2 for t in L)
   L=[tuple(map(F,t)) for t in L];T=list(map(F,T));ls0,us0=verify_sine_log(L,T)
   if swap:N,D=D,N
   rr=[]
   for alpha,(l,h) in zip(N,L):
    rr.append(form(alpha,times(one0,-l)))
    rr.append(form(times(one0,h),times(alpha)))
   terms=[times(alpha,m) for alpha,(m,c) in zip(N,ls0)]+[times(beta,-m) for beta,(m,c) in zip(D,us0)]
   c0=sum(c for m,c in ls0)-sum(c for m,c in us0)
   rr.append(form(*terms,times(one0,c0)))
   prefix=[]
   for i,q in enumerate(rr):
    walk(rows+prefix+[q],arcs,comps,c,path+'.'+str(i),seenb,seenl)
    prefix.append(tuple(-x for x in q))
   return
  if kind=='sine_box_prefix':
   assert type(swap)==int and swap in (0,1) and len(L)==len(U)==k
   L=list(map(F,L));U=list(map(F,U));verify_sine_box(L,U)
   if swap:N,D=D,N
   rr=[]
   for alpha,l in zip(N,L):
    rr.append(form(alpha,times(one0,-l)))
    rr.append(form(one0,times(alpha),times(one0,-l)))
   for beta,u,s in zip(D,U,S):
    if u==F(1,2):continue
    rr.append(form(beta,times(one0,u-1)) if s else form(times(one0,u),times(beta)))
   prefix=[]
   for i,q in enumerate(rr):
    walk(rows+prefix+[q],arcs,comps,c,path+'.'+str(i),seenb,seenl)
    prefix.append(tuple(-x for x in q))
   return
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
 if cl not in records:continue
 w,e,b=cases[0]
 for mix,rows,arcs in charts(w,e,b):
  rows=list(rows)+universal_support_rows(r0)+universal_mixed_rows(r0)
  N0=len(rows);Q0=(r0+1/r0)/2
  ss=sorted(set([F(j,20) for j in range(10,37) if 1/Q0<F(j,20)<Q0]+[1/Q0,Q0,F(1)]))
  order=common_order(w);MR=set()
  for i,j in Cmb(range(28),2):
     if j in order[i]:p,q=i,j
     elif i in order[j]:p,q=j,i
     else:continue
     for slope in ss:MR.update(form(rr) for rr in mean_support_sparse(p,q,0,Q0,slope))
  rows+=sorted(MR-set(rows))
  print("mean-base",cl,N0,"added",len(rows)-N0,"total",len(rows),flush=True)

  rr=records[cl]
  c={"s":str(w),"e":e,"bound":b,"cls":cl,"bank":{p:r["cert"] for p,r in rr.items() if r["kind"]=="leaf"},"branches":{p:r["branch"] for p,r in rr.items() if r["kind"]=="branch"}}
  before=(leaves,splits,terms,len(holes))
  seenb=set();seenl=set()
  walk(RowBank(rows),arcs,mkcomp(w),c,"root",seenb,seenl)
  assert seenb==set(c["branches"]) and seenl==set(c["bank"]),("unreachable record",cl,set(c["branches"])-seenb,set(c["bank"])-seenl)
  print("class",cl,"rows",len(rows),"leaves",leaves-before[0],"splits",splits-before[1],"weights",terms-before[2],"open nodes",len(holes)-before[3],flush=True)
if holes:
 print("PARTIAL only: exact leaves",leaves,"splits",splits,"weights",terms,"open nodes",len(holes),"no global lower bound claimed",flush=True)
 if not partial:raise AssertionError("Missing branches")
else:
 print("exact supplied chart exclusion at",packet["G"],"R",r0,"h",hm,"hpair",hz,"paired chart representatives",len(AT),"leaves",leaves,"splits",splits,"weights",terms,flush=True)

