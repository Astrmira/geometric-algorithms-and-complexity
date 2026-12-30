#!/usr/bin/env python3
from fractions import Fraction as F
import itertools,json,random,sympy as s
x,t=s.symbols("x t"); rng=random.Random(314159)
def q(v):return F(v)
def ev(c,t):return sum(a*t**k for k,a in enumerate(c))
def evalsym(f,u):return q(f.subs(x,s.Rational(u.numerator,u.denominator)))
def triples_from_roots(r,z,A):
 # A may be x or x^2; these generate B,C by integrating in the parameter x.
 B=s.integrate(-s.Rational(3,2)*(r+z)*s.diff(A,x),x)
 C=s.integrate(3*r*z*s.diff(A,x),x)
 assert s.simplify(s.diff(B,x)+s.Rational(3,2)*(r+z)*s.diff(A,x))==0
 assert s.simplify(s.diff(C,x)-3*r*z*s.diff(A,x))==0
 return B,C
def less(a,b):return a is None or b is None or a<b
def maxlo(a,b):return b if a is None else a if b is None else max(a,b)
def minhi(a,b):return b if a is None else a if b is None else min(a,b)
def eligible(domain,T):
 lo,hi=domain;return (lo is None or lo<T) and (hi is None or T<hi)
def derivative_check(P,Q,dom,sign):
 # Q-A greater than P-A. Convex quadratic exact endpoint/vertex test.
 a=3*(Q[3]-P[3]);b=2*(Q[2]-P[2]);c=Q[1]-P[1];assert a>0
 lo,hi=dom
 if lo is not None and hi is not None and lo>=hi:return False
 def v(T):return a*T*T+b*T+c
 if sign>0:
  for T in [lo,hi]:
   if T is not None:assert v(T)>=0
  vertex=-b/(2*a)
  if (lo is None or lo<vertex) and (hi is None or vertex<hi):assert v(vertex)>0
 else:
  assert lo is not None and hi is not None
  assert v(lo)<=0 and v(hi)<=0
 return True
def part_domains(domains,kind):
 if kind!="proper":return [],len(domains),0
 order=sorted(domains,key=lambda k:domains[k]);assert all(domains[a][0]<=domains[b][0] and domains[a][1]<=domains[b][1] for a,b in zip(order,order[1:]))
 cuts=[];cmax=None
 for i in order:
  lo,hi=domains[i]
  if cmax is None or lo>=cmax:
   cmax=hi;cuts.append(cmax)
 B=[None]+cuts+[None];part=0;maxmeet=0
 for i in order:
  lo,hi=domains[i];meet=0
  for a,b in zip(B,B[1:]):
   if (a is not None and hi<=a) or (b is not None and b<=lo):continue
   meet+=1
   assert not ((a is None or a<lo) and (b is None or hi<b)) # no strict interior interval
  assert 1<=meet<=2;part+=meet;maxmeet=max(maxmeet,meet)
 return cuts,part,maxmeet
def run(name,stock,parts,B,C,A,r=None,z=None,types=None,explicit=None):
 # stock = rational parameters, parts = partition into monotone parameter arcs.
 cc=[]
 if explicit is not None:cc,rs,zs=explicit
 else:
  for u in stock:cc.append([F(rng.randint(-500,500),37),evalsym(C,u),evalsym(B,u),evalsym(A,u)])
 N=len(cc);assert sorted(sum(parts,[]))==list(range(N))
 bands=[];metadata=[];checked=0;boundaries=set();partCount=0;maxMeet=0
 for ids,kind in zip(parts,types):
  ids=sorted(ids,key=lambda i:cc[i][3]);assert len(set(cc[i][3] for i in ids))==len(ids)
  if r is None and (explicit is None or rs is None):
   bs=[({i:(None,None) for i in ids},1,"nested")]
  else:
   if explicit is None:rr={i:evalsym(r,stock[i]) for i in ids};zz={i:evalsym(z,stock[i]) for i in ids}
   else:rr={i:rs[i] for i in ids};zz={i:zs[i] for i in ids}
   assert all(rr[i]<zz[i] for i in ids);boundaries.update(rr.values());boundaries.update(zz.values())
   bs=[({i:(None,rr[i]) for i in ids},1,'nested'),({i:(rr[i],zz[i]) for i in ids},-1,kind),({i:(zz[i],None) for i in ids},1,'nested')]
  for D,sign,ty in bs:
   if ty=="nested":
    for i,j in itertools.combinations(D,2):
     a,b=D[i],D[j]
     def contains(a,b):return (a[0] is None or (b[0] is not None and a[0]<=b[0])) and (a[1] is None or (b[1] is not None and b[1]<=a[1]))
     assert contains(a,b) or contains(b,a)
   cuts,particip,meet=part_domains(D,ty);boundaries.update(cuts);partCount+=particip;maxMeet=max(maxMeet,meet)
   for i,j in itertools.combinations(ids,2):
    lo=maxlo(D[i][0],D[j][0]);hi=minhi(D[i][1],D[j][1])
    checked+=derivative_check(cc[i],cc[j],(lo,hi),sign)
   bands.append(D);metadata.append((ty,cuts))
 # Pair root isolation on the whole real axis, union rational band endpoints.
 intervals=set((v,v) for v in boundaries);roots=0
 for i,j in itertools.combinations(range(N),2):
  c=[cc[i][k]-cc[j][k] for k in range(4)]
  poly=s.Poly(sum(s.Rational(v.numerator,v.denominator)*t**k for k,v in enumerate(c)),t,domain=s.QQ)
  assert not poly.is_zero
  for (lo,hi),mult in poly.intervals(eps=s.Rational(1,10**32)):
   intervals.add((q(lo),q(hi)));roots+=1
 R=sorted(intervals);assert all(a[1]<b[0] for a,b in zip(R,R[1:])),"nonseparated unequal endpoints"
 cells=[R[0][0]-1]+[(a[1]+b[0])/2 for a,b in zip(R,R[1:])]+[R[-1][1]+1]
 words=[[] for _ in bands];W=[];checks=0
 for T in cells:
  values=[ev(c,T) for c in cc];j=max(range(N),key=lambda i:values[i]);assert all(values[j]>v for i,v in enumerate(values) if i!=j)
  if not W or W[-1]!=j:W.append(j)
  candidates=[]
  for D,w in zip(bands,words):
   ids=[i for i in D if eligible(D[i],T)]
   i=max(ids,key=lambda j:values[j]) if ids else None
   if i is not None:
    assert all(values[i]>values[k] for k in ids if k!=i)
    checks+=len(ids)-1;candidates.append(i)
   if not w or w[-1]!=i:w.append(i)
  assert j in candidates and j==max(candidates,key=lambda i:values[i])
 def ds2(w):
  U=set(w)-{None}
  for i,j in itertools.combinations(U,2):
   last=None;r=0
   for a in w:
    if a in (i,j) and a!=last:last=a;r+=1
   assert r<=3
  return len(U)*(len(U)-1)//2
 catpairs=0;catpieces=0;catchecks=0
 for D,(ty,cuts),w in zip(bands,metadata,words):
  if ty=="nested":catpairs+=ds2(w);continue
  E=[None]+cuts+[None]
  for lo,hi in zip(E,E[1:]):
   cats=[[],[],[]]
   for i,(a,b) in D.items():
    if (lo is not None and b<=lo) or (hi is not None and hi<=a):continue
    left=lo is not None and a<=lo;right=hi is not None and b>=hi
    assert left or right
    cats[0 if left and right else 1 if left else 2].append(i)
   cw=[[],[],[]]
   for T in cells:
    if not eligible((lo,hi),T):continue
    V=[ev(c,T) for c in cc];can=[]
    for J,Z in zip(cats,cw):
     I=[i for i in J if eligible(D[i],T)]
     i=max(I,key=lambda i:V[i]) if I else None
     if i is not None:can.append(i)
     if not Z or Z[-1]!=i:Z.append(i)
    I=[i for i in D if eligible(D[i],T)]
    assert (max(I,key=lambda i:V[i]) if I else None)==(max(can,key=lambda i:V[i]) if can else None);catchecks+=1
   for Z in cw:catpairs+=ds2(Z);catpieces+=sum(x is not None for x in Z)
 pieces=sum(sum(i is not None for i in w) for w in words)
 return dict(name=name,N=N,bands=len(bands),pair_roots=roots,cells=len(cells),full_runs=len(W),band_pieces=pieces,overlap_derivatives=checked,proper_participation=partCount,max_proper_bin_meet=maxMeet,strict_band_comparisons=checks,category_ds2_pairs=catpairs,category_pieces=catpieces,category_overlay_cells=catchecks)
stocks=[F(1,2**a) for a in range(8,0,-1)]+[F(1)]+[F(2**a) for a in range(1,9)]
regular=[F(i,5) for i in range(1,18)]
for name,r,z,A,stock,parts,types in [
 ("proper-scale-up",x,x+x*x,x,stocks,[list(range(len(stocks)))],["proper"]),
 ("proper-scale-down",-x-x*x,-x,x,stocks,[list(range(len(stocks)))],["proper"]),
 ("nested-opposite",-x*x,x,x,regular,[list(range(len(regular)))],["nested"]),
 ("constant-boundary",-1+0*x,x,x,regular,[list(range(len(regular)))],["nested"]),
 ("algebraic-proper",x,x+x*x,x*x,stocks,[list(range(len(stocks)))],["proper"]),
 ("algebraic-two-sheets",x*x-x,x*x-x+2+x*x/10,x*x,[-F(i,7) for i in range(14,0,-1)]+[F(i,8) for i in range(1,15)], [list(range(14)),list(range(14,17)),[17],list(range(18,28))], ["proper","proper","nested","proper"]),
 ("rational-proper",1/x**2,1/x**2+x*x,x,[F(i,50) for i in range(1,18)],[list(range(17))],["proper"]),
 ("rational-large",1/x**2,1/x**2+x*x,x,[F(i,5) for i in range(6,23)],[list(range(17))],["nested"]),
 ("polynomial-turn",x*x-5,x*x+2+x**4,x,[-F(i,4) for i in range(9,0,-1)]+[F(i,4) for i in range(1,10)],[list(range(9)),list(range(9,18))],["proper","proper"])
]:
 B,C=triples_from_roots(r,z,A)
 print(json.dumps(run(name,stock,parts,B,C,A,r,z,types),sort_keys=True))
print(json.dumps(run("no-real-root",regular,[list(range(len(regular)))],x**3/3,x**5/5+x,x,types=["nested"]),sort_keys=True))

# Arbitrary discrete stocks built directly from adjacent normalized derivative
# coefficients; no fitted polynomial curve is used.
def discrete(name,r,z,ty):
 n=len(r)+1;assert len(r)==len(z)==n-1
 C=[[F(rng.randint(-500,500),37),F(0),F(0),F(0)]]
 for i,(a,b) in enumerate(zip(r,z)):
  w=F(rng.randint(1,20),11);old=C[-1]
  C.append([F(rng.randint(-500,500),37),old[1]+3*a*b*w,old[2]-F(3,2)*(a+b)*w,old[3]+w])
  U,V=C[-2:];assert [(V[j]-U[j])/w for j in [1,2,3]]==[3*a*b,-F(3,2)*(a+b),F(1)]
 return run(name,[F(i) for i in range(n)],[list(range(n))],None,None,None,types=[ty],explicit=(C,r+[r[-1]],z+[z[-1]]))
n=20
r=[F(0)];z=[F(1)]
for j in range(1,n-1):
 r.append(r[-1]+F(rng.randint(0,4),3**(j//3)))
 z.append(max(z[-1],r[-1]+F(rng.randint(1,4),2**j)))
print(json.dumps(discrete("discrete-proper-weak-up",r,z,"proper"),sort_keys=True))
print(json.dumps(discrete("discrete-proper-weak-down",r[::-1],z[::-1],"proper"),sort_keys=True))
print(json.dumps(discrete("discrete-nested",r,[max(z)+F(n-i,7) for i in range(n-1)],"nested"),sort_keys=True))
print(json.dumps(discrete("discrete-constant-boundary",[min(r)-1]*(n-1),z,"nested"),sort_keys=True))
