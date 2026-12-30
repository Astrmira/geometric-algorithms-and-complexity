#!/usr/bin/env python3
import json,sys,itertools,sympy as s
from fractions import Fraction as F
from pathlib import Path
D0=json.loads(sys.argv[1]) if len(sys.argv)>1 else json.loads(Path(__file__).with_name("data.json").read_text())
B=D0["bank"];w=B["word"];D=int(B["D"]);tt=list(map(int,B["times"]));C=[list(map(int,q)) for q in B["coeff"]];N=len(C)
assert len(w)==len(tt)==156 and N==30 and all(a<b for a,b in zip(tt,tt[1:]))
assert set(w)==set(chr(65+i) for i in range(N)) and all(a!=b for a,b in zip(w,w[1:]))
def canon(w):
 d={}
 return ''.join(d.setdefault(c,chr(65+len(d))) for c in w)
def compress(w):
 return ''.join(c for i,c in enumerate(w) if not i or c!=w[i-1])
u=D0["old_word"];assert canon(u)==w and len(u)==156
assert canon(compress(u.replace("^","")))==D0["parent_word"] and len(D0["parent_word"])==150
def val(q,t):return sum(q[k]*t**k*D**(3-k) for k in range(4))
gaps=[val(C[ord(c)-65],t)-val(q,t) for c,t in zip(w,tt) for j,q in enumerate(C) if j!=ord(c)-65]
assert min(gaps)>0 and min(gaps)==int(B["min_gap"])
x=s.symbols("x");pair_runs={};roots=[]
for a,b in itertools.combinations(range(N),2):
 i,j=chr(65+a),chr(65+b);p=compress(''.join(c for c in w if c in (i,j)))
 assert 2<=len(p)<=4;pair_runs[len(p)]=pair_runs.get(len(p),0)+1
 q=[C[a][k]-C[b][k] for k in range(4)]
 poly=s.Poly(sum(q[k]*x**k for k in range(4)),x,domain=s.ZZ)
 assert not poly.is_zero
 for (l,r),m in poly.intervals(eps=s.Rational(1,10**36)):
  assert m==1;roots.append((F(l),F(r),a,b))
roots.sort();assert all(a[1]<b[0] for a,b in zip(roots,roots[1:])),"not separated"
cells=[roots[0][0]-1]+[(a[1]+b[0])/2 for a,b in zip(roots,roots[1:])]+[roots[-1][1]+1]
wins=[]
for t in cells:
 P=[sum(q[k]*t**k for k in range(4)) for q in C];a=max(range(N),key=lambda j:P[j])
 assert all(P[a]>v for j,v in enumerate(P) if j!=a);wins.append(chr(65+a))
assert compress(''.join(wins))==w
switches=0
for (l,r,a,b),i,j in zip(roots,wins,wins[1:]):
 if i==j:continue
 assert {ord(i)-65,ord(j)-65}=={a,b};switches+=1
# Reverse the two rational split windows to one collapsed point each.
T=[F(t,D) for t in tt];Q=[[F(v,D) for v in q] for q in C];labels=list(dict.fromkeys(u));windows={};coincident=[]
for E in B["construction"]["events"]:
 pair=E["pair"];i=u.index(pair*2);j,k=map(labels.index,pair)
 y=F(E["time"]);S=list(map(F,E["split"]));e=y-S[1];e*=2
 assert e>0 and S==[y-2*e,y-e/2,y+e/2,y+2*e] and T[i:i+4]==S
 d=Q[k][3]-Q[j][3];assert d>0
 assert [Q[j][r]-Q[k][r] for r in range(4)]==[d*(y**3-e**2*y),-d*(3*y*y-e*e),3*d*y,-d]
 Q[j][0]+=d*e*e*y;Q[j][1]-=d*e*e
 assert [Q[j][r]-Q[k][r] for r in range(4)]==[d*y**3,-3*d*y*y,3*d*y,-d]
 windows[i]=(y,j,k);coincident.append(dict(pair=pair,time=str(y),epsilon=str(e),delta=str(d)))
i=0;cg=[];m=0
while i<len(w):
 if i in windows:t,j,k=windows[i];i+=4
 else:t=T[i];j=ord(w[i])-65;k=-1;i+=1
 def ev(q):return sum(q[r]*t**r for r in range(4))
 p=ev(Q[j])
 if k>=0:assert ev(Q[k])==p
 cg.extend(p-ev(q) for z,q in enumerate(Q) if z not in (j,k));m+=1
assert m==150 and min(cg)>0 and min(cg)==F(B["construction"]["collapsed_min_gap"])
print(json.dumps(dict(N=N,length=len(w),comparisons=len(gaps),min_gap=str(min(gaps)),pair_runs=pair_runs,isolated_roots=len(roots),root_cells=len(cells),switches=switches,parent_length=150,collapsed_samples=m,collapsed_comparisons=len(cg),collapsed_min_gap=str(min(cg)),triple_contacts=coincident),sort_keys=True))
