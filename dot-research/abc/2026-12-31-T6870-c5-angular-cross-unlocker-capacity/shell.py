"""Exact common-direction first/second-layer ball-trace oracle."""
import itertools as I,math,json
from fractions import Fraction as F
from pathlib import Path
from core import catalogue,mask,det,facets
from circuits import verify
D=Path(__file__).parent
C=I.combinations
def sub(x,y): return tuple(a-b for a,b in zip(x,y))
def dot(x,y): return sum(a*b for a,b in zip(x,y))
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def primitive(x,canonical=False):
 if not any(x):return None
 d=math.lcm(*(F(a).denominator for a in x));x=tuple(int(a*d)for a in x);g=math.gcd(*x);x=tuple(a//g for a in x)
 if canonical and next(a for a in x if a)<0:x=tuple(-a for a in x)
 return x
def sphere(a,b,d):
 q=a*a+b*b+d*d
 return (F(2*a*d,q),F(2*b*d,q),F(d*d-a*a-b*b,q))
def graph(P):
 # Actual spherical cap pairs are exactly the edges of the actual convex hull.
 H=facets(P,list(range(len(P))));E=set()
 for f in H:
  V=[i for i,p in enumerate(P)if dot(p,f[:3])==f[3]]
  assert len(V)==3 # all literal spherical controls GP within their layers
  E.update(C(V,2))
 alpha=max(len(J)for k in range(len(P)+1)for J in C(range(len(P)),k)if all(e not in E for e in C(J,2)))
 clique=max(len(J)for k in range(len(P)+1)for J in C(range(len(P)),k)if all(e in E for e in C(J,2)))
 return E,alpha,clique

def unique_edge_safe(T,E,G,j):
 # j indicates layer of selected three; pair in other layer is a nonedge.
 count=0;bank=[];eligible=0
 for e in sorted(E):
  I0=[i for i in range(8)if i not in e and all(tuple(sorted((i,v)))not in E for v in e)]
  if not I0:continue
  eligible+=1
  W=[i for i in range(8)if mask([8*j+v for v in e]+[8*(1-j)+i])not in T]
  M=[p for p in C(W,2)if p not in G]
  count+=len(I0)*len(M)
  for i in I0:
   for p in M:
    f=mask([8*j+v for v in (*e,i)]+[8*(1-j)+v for v in p])
    assert all(mask(K)not in T for K in C([v for v in range(16)if f>>v&1],3))
    bank.append(f)
 assert len(set(bank))==count
 return dict(count=count,eligible=eligible,safe=sorted(bank))

def shell_catalogue(P,L=8):
 n=len(P);assert n-L>=4 and L>=4
 RR=[dot(p,p)for p in P];assert len(set(RR[:L]))==len(set(RR[L:]))==1 and RR[0]<RR[L]
 # Use integer homogeneous scalings to clear all denominators of the projections.
 d=math.lcm(*(a.denominator for p in P for a in p));P=[tuple(int(a*d)for a in p)for p in P]
 group=[range(L), range(L,n)];normals=sorted({primitive(sub(P[i],P[j]),True)for A in group for i,j in C(A,2)})
 assert None not in normals and any(det([list(x),list(y),list(z)]) for x,y,z in C(normals,3))
 flags={a:set()for a in normals}
 for a,b in C(normals,2):
  w=primitive(cross(a,b),True)
  if w is not None:flags[a].add(w);flags[b].add(w)
 T=set();A=set();proof={};checks=0;directions=set();nf=0
 for a,W in flags.items():
  for wi in sorted(W):
   for s in (1,-1):
    w=tuple(s*x for x in wi);directions.add(w);u=cross(a,w);p=[dot(x,w)for x in P];v=[dot(x,u)for x in P];q=[dot(x,a)for x in P]
    for t,h in I.product((1,-1),repeat=2):
     orders=[sorted(A,key=lambda i:(p[i],t*v[i],h*q[i]),reverse=True)for A in group]
     # All within-group comparisons are strict in lexicographic perturbation.
     assert all(len({(p[i],t*v[i],h*q[i])for i in A})==len(A)for A in group)
     nf+=1
     for k in range(4):
      z=3-k;checks+=1
      tri=orders[0][:k]+orders[1][:z];m=mask(tri);A.add(m)
      if z and p[orders[1][z-1]]<=p[orders[0][k]]:continue
      T.add(m)
      if m not in proof:proof[m]={'w':w,'tangent':tuple(t*x for x in u),'normal':tuple(h*x for x in a)}
 return T,dict(angular=sorted(A),normals=len(normals),signed_vertices=len(directions),flags=nf,checks=checks,certificate=proof)
if __name__=='__main__':
 S=json.load(open(D/'input.json'));A=[]
 for x in S:
  P=[tuple(F(a)*F(x['r'][i//8])for a in sphere(*v))for i,v in enumerate(x['parameters'])];assert len(set(P))==16
  T,R=shell_catalogue(P)
  U,checks,W=catalogue(P);assert T==U
  # Independent signed circuits (allow lower ranks since shell rank5 is nongeneric).
  m=math.lcm(*(a.denominator for p in P for a in p))
  # Integer row scaling: p as actual integer d*p preserves similarity; last row pole.
  Q=[tuple(int(a*m)for a in p)for p in P];Y=[[*p,1,dot(p,p)]for p in Q]+[[0,0,0,0,1]]
  V,nc=verify(Y,lastplus=False);assert T==set(V)
  E,ea,ec=graph(P[:8]);G,ga,gc=graph(P[8:]);R['cap_graphs']=[dict(edges=sorted(E),alpha=ea,clique=ec),dict(edges=sorted(G),alpha=ga,clique=gc)]
  angular=set(R['angular']);R['unique_edge_safe']=[unique_edge_safe(T,E,G,0),unique_edge_safe(T,G,E,1)];R['unique_edge_angular_safe']=[unique_edge_safe(angular,E,G,0),unique_edge_safe(angular,G,E,1)]
  # Independent unrestricted affine sign catalogue for the angular relaxation:
  # use same ranks except pole omitted; enumerate every kernel ray and verify all six-row signed circuits without pole.
  def angular_direct(P):
   import core
   Q=[core.row([*p,F(1),dot(p,p)])for p in P];n=len(Q)
   B={}
   for I0 in C(range(n),4):
    w=core.kernel([Q[i]for i in I0])
    if not any(w):continue
    z=[dot(w,q)for q in Q];a=mask(i for i,v in enumerate(z)if v>0);b=mask(i for i,v in enumerate(z)if v<0)
    for u,v in ((a,b),(b,a)):
     if u.bit_count()>3:continue
     for J in C([i for i in range(n)if not (u|v)>>i&1],3-u.bit_count()):
      m=u|mask(J);B[m]=B.get(m,0)|u|v
   return {m for m,v in B.items()if v==(1<<n)-1}
  assert angular_direct(P)==angular
  H=[mask(J)for J in C(range(16),5)if all(mask(K)not in T for K in C(J,3))]
  print(x['name'],len(T),len(H),R['normals'],R['signed_vertices'],R['flags'],R['checks'],nc,'angular',len(angular),'caps alpha',ea,ga,'unique-safe',sum(q['count']for q in R['unique_edge_safe']),flush=True)
  A.append(dict(name=x['name'],physical=[[str(a)for a in p]for p in P],triples=sorted(T),safe_fives=H,oracle=R,raw_score_checks=checks,circuits=nc))
 (D/'replay.json').write_text(json.dumps(A,indent=2,sort_keys=True))
