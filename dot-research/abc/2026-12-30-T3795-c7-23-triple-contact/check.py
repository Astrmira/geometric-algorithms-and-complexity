import json,sys,itertools,sympy as s
from fractions import Fraction as F
from pathlib import Path
DATA=json.loads(sys.argv[1]) if len(sys.argv)>1 else json.loads(Path(__file__).with_name("data.json").read_text())
banks=DATA["banks"]
x=s.symbols("x")
def allproof(B):
 w=B['word'];D=int(B['D']);tt=list(map(int,B['times']));C=[list(map(int,q)) for q in B['coeff']];N=len(C)
 assert len(w)==len(tt)==115 and N==23 and all(a<b for a,b in zip(tt,tt[1:]))
 assert set(w)==set(chr(65+i) for i in range(N)) and all(a!=b for a,b in zip(w,w[1:]))
 def val(q,t):return sum(q[k]*t**k*D**(3-k) for k in range(4))
 gaps=[val(C[ord(c)-65],t)-val(q,t) for c,t in zip(w,tt) for j,q in enumerate(C) if j!=ord(c)-65]
 assert min(gaps)>0 and min(gaps)==int(B['min_gap'])
 pair_runs={};roots=[]
 for a,b in itertools.combinations(range(N),2):
  u,v=chr(65+a),chr(65+b);p=[]
  for c in w:
   if c in (u,v) and (not p or p[-1]!=c):p.append(c)
  assert 2<=len(p)<=4;pair_runs[len(p)]=pair_runs.get(len(p),0)+1
  q=[C[a][k]-C[b][k] for k in range(4)]
  poly=s.Poly(sum(q[k]*x**k for k in range(4)),x,domain=s.ZZ)
  assert not poly.is_zero
  for (l,r),m in poly.intervals(eps=s.Rational(1,10**32)):
   assert m==1
   roots.append((F(l),F(r),a,b))
 roots.sort()
 assert all(a[1]<b[0] for a,b in zip(roots,roots[1:])),"not separated"
 cells=[roots[0][0]-1]+[(a[1]+b[0])/2 for a,b in zip(roots,roots[1:])]+[roots[-1][1]+1]
 word=[];wins=[]
 for t in cells:
  P=[sum(q[k]*t**k for k in range(4)) for q in C];a=max(range(N),key=lambda j:P[j])
  assert all(P[a]>v for j,v in enumerate(P) if j!=a)
  c=chr(65+a);wins.append(c)
  if not word or c!=word[-1]:word.append(c)
 assert ''.join(word)==w
 # At each actual winner change the isolated root belongs exactly to both winners.
 switches=0
 for k,((l,r,a,b),u,v) in enumerate(zip(roots,wins,wins[1:])):
  if u==v:continue
  assert {ord(u)-65,ord(v)-65}=={a,b};switches+=1
 print(json.dumps(dict(N=N,length=len(w),comparisons=len(gaps),min_gap=str(min(gaps)),pair_runs=pair_runs,isolated_roots=len(roots),cells=len(cells),switches=switches),sort_keys=True))

def check_triple(B):
 D=int(B['D']);P=[[F(int(x),D) for x in q] for q in B['coeff']];T=[F(int(x),D) for x in B['times']];w=B['word'];S=B['construction'];x=F(S['triple_time']);e=F(S['split_radius']);a,b=map(lambda c:ord(c)-65,S['forcepair'])
 assert e>0 and P[b][3]>P[a][3]
 delta=P[b][3]-P[a][3];r=[x-e,x,x+e]
 M=[-r[0]*r[1]*r[2],r[0]*r[1]+r[0]*r[2]+r[1]*r[2],-sum(r),F(1)]
 assert all(P[b][j]-P[a][j]==delta*M[j] for j in range(4))
 ti=w.index(S['forcepair']*2);assert T[ti:ti+4]==[x-2*e,x-e/2,x+e/2,x+2*e]
 T=T[:ti]+[x]+T[ti+4:];w=w[:ti]+w[ti]+w[ti+4:]
 R=[-x**3,3*x*x,-3*x,F(1)];P[a]=[P[b][j]-delta*R[j] for j in range(4)]
 def val(q,t):return sum(q[j]*t**j for j in range(4))
 assert val(P[a],x)==val(P[b],x)
 gaps=[]
 for i,(c,t) in enumerate(zip(w,T)):
  owner=ord(c)-65
  for j,q in enumerate(P):
   if j==owner or i==ti and j in (a,b):continue
   gaps.append(val(P[owner],t)-val(q,t))
 assert min(gaps)>0 and min(gaps)==F(S['collapsed_min_gap'])
 print(json.dumps(dict(triple_pair=S['forcepair'],collapsed_length=len(w),strict_comparisons=len(gaps),triple_time=str(x),split_radius=str(e),collapsed_min_gap=str(min(gaps)))))
for B in banks:
 check_triple(B);allproof(B)


def canon(w):
 d={}
 return ''.join(d.setdefault(c,chr(65+len(d))) for c in w)
def delete(w,c):
 p=[x for x in w if x!=c]
 return canon(''.join(x for j,x in enumerate(p) if not j or x!=p[j-1]))
cnt=0
for p in DATA["paths"]:
 w=DATA["goals"][p["goal"]]
 assert (len(set(w)),len(w)) in [(26,133),(27,139)]
 for c in p["deleted"]:
  assert c in w
  v=delete(w,c)
  assert len(set(v))==len(set(w))-1 and len(w)-len(v) in (5,6)
  w=v;cnt+=1
 assert w==banks[p["bank"]]["word"]
print(json.dumps(dict(goal_words=len(DATA["goals"]),deletion_chains=len(DATA["paths"]),deletions=cnt)))
