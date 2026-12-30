import json,sys,itertools,sympy as s
from fractions import Fraction as F
from pathlib import Path
D=json.loads(sys.argv[1]) if len(sys.argv)>1 else json.loads(Path(__file__).with_name("data.json").read_text())
def canon(w):
 d={}
 return ''.join(d.setdefault(c,chr(65+len(d))) for c in w)
def proj(w,c):
 q=[x for x in w if x in c]
 return ''.join(x for j,x in enumerate(q) if not j or x!=q[j-1])
for a in D['targets']:
 w=a['word'][::-1] if a['reverse'] else a['word']
 A,Q,R,W=(a[k] for k in ['D','Q','R','W'])
 i=a['local_start'];j=a['far_tangent'];k=a['later_R']
 assert w[i:i+7]==A+Q+A+R+A+R+Q and w[j-1:j+2]==W+Q+W and i+6<j<k and w[k]==R
 rr=proj(w,R+W);assert rr==R+W+R+W
 p=proj(w,A+Q+R+W)
 assert canon(p)==D['core']['word']
 groups=a['projection']
 for g in groups:
  assert all(w[z]==g['c'] for z in g['indices'])
 assert [g['c'] for g in groups]==[R,W,R,W]
 assert groups[1]['indices'][0]<j<groups[1]['indices'][-1]
 assert a['far_before']>i+6 and w[a['far_before']]==Q
 print(json.dumps(dict(idx=a['idx'],orientation=a['reverse'],local=canon(w[i:i+7]),four_projection=canon(p),far_split=j,old_RW=canon(rr))))
B=D['core'];w=B['word'];den=int(B['D']);T=[F(t,den) for t in B['times']];P=[[F(c,den) for c in q] for q in B['coeff']]
def ev(q,t):return sum(c*t**i for i,c in enumerate(q))
gaps=[ev(P[ord(c)-65],t)-ev(q,t) for c,t in zip(w,T) for i,q in enumerate(P) if i!=ord(c)-65]
assert min(gaps)>0 and min(gaps)*den**4==int(B['min_gap'])
x=s.symbols('x');roots=[]
for i,j in itertools.combinations(range(len(P)),2):
 q=s.Poly(sum((P[i][k]-P[j][k])*x**k for k in range(4)),x)
 for (a,b),m in q.intervals(eps=s.Rational(1,10**25)):
  assert m==1;roots.append((F(a),F(b),i,j))
roots.sort();union=[]
for a,b,i,j in roots:
 if union and a<=union[-1][1]:
  assert a==b==union[-1][0]==union[-1][1] # shared rational root
 else:union.append((a,b))
cells=[union[0][0]-1]+[(a[1]+b[0])/2 for a,b in zip(union,union[1:])]+[union[-1][1]+1]
seq=[]
for t in cells:
 p=[ev(q,t) for q in P];j=max(range(len(P)),key=lambda k:p[k]);assert all(p[j]>v for i,v in enumerate(p) if i!=j)
 seq.append(chr(65+j))
assert ''.join(c for i,c in enumerate(seq) if not i or c!=seq[i-1])==w

# A rational projective time reparametrization stretches the far events,
# preserving every strict sample sign because the denominator is positive.
from math import comb
lam=F(3,4);TT=[t/(1-lam*t) for t in T]
PP=[]
for q in P:
 a=[F(0)]*4
 for k in range(4):
  for j in range(4-k):a[k+j]+=q[k]*comb(3-k,j)*lam**j
 PP.append(a)
assert all(ev(PP[ord(c)-65],u)>ev(q,u) for c,u in zip(w,TT) for j,q in enumerate(PP) if j!=ord(c)-65)
x0=(TT[0]+TT[6])/2;e=(TT[6]-TT[0])/2;y=TT[8];z=TT[10];d=y-x0;Bmax=z-x0
m=abs(PP[1][3]-PP[0][3])+abs(PP[2][3]-PP[0][3])
mu=ev(PP[3],y)-ev(PP[2],y)
assert mu>0 and ev(PP[1],y)>ev(PP[3],y) and ev(PP[2],z)>ev(PP[1],z)
assert e<=d/2 and e>=2*mu*d/(27*m*Bmax**3)
print(json.dumps(dict(core=w,comparisons=len(gaps),min_gap=str(min(gaps)),roots=len(roots),cells=len(cells),transformed_mu=str(mu),transformed_e=str(e),transformed_d=str(d),quantitative_lower=str(2*mu*d/(27*m*Bmax**3)))))
# Exact local cubic/quadratic stock.
A=[F(-3,4),F(1),F(3,2),F(-1)];Q=[F(-57,4),F(-47,8),F(29,8),F(0)];R=[F(0)]*4;ls='ABACACB';pp=[A,Q,R];gg=[]
for u,c in zip(range(-3,4),ls):
 j=ord(c)-65
 gg.extend(ev(pp[j],F(u))-ev(q,F(u)) for k,q in enumerate(pp) if k!=j)
assert min(gg)==F(3,4)
print(json.dumps(dict(local=ls,strict_comparisons=len(gg),min_gap=str(min(gg)))))
