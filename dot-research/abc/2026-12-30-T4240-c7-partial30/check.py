import json,sys,itertools,sympy as s
from fractions import Fraction as F
from pathlib import Path
DATA=json.loads(sys.argv[1]) if len(sys.argv)>1 else json.loads(Path(__file__).with_name("data.json").read_text())
banks=DATA["banks"]
x=s.symbols("x")
def allproof(B):
 w=B['word'];D=int(B['D']);tt=list(map(int,B['times']));C=[list(map(int,q)) for q in B['coeff']];N=len(C)
 assert len(w)==len(tt)==155 and N==30 and all(a<b for a,b in zip(tt,tt[1:]))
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
for B in banks:allproof(B)

def canon(w):
 d={}
 return ''.join(d.setdefault(c,chr(65+len(d))) for c in w)
P=DATA['parent'];z=DATA['new_label'];w=banks[0]['word']
assert [i for i,c in enumerate(w) if c==z]==DATA['slots']
q=[c for c in w if c!=z];q=[c for i,c in enumerate(q) if not i or c!=q[i-1]]
labels=list(dict.fromkeys(q));assert canon(q)==P['word']
assert banks[0]['D']==P['D'] and [banks[0]['coeff'][ord(c)-65] for c in labels]==P['coeff']
a=DATA['abstract156'];assert len(a)==156 and len(set(a))==30 and all(x!=y for x,y in zip(a,a[1:]))
cnt=0
for x,y in itertools.combinations(set(a),2):
 q=[c for c in a if c in (x,y)];q=[v for i,v in enumerate(q) if not i or v!=q[i-1]];assert len(q)<=4;cnt+=1
assert cnt==435
print(json.dumps(dict(parent_length=len(P['word']),old_coefficients_exactly_retained=True,new_occurrences=len(DATA['slots']),abstract_length=len(a),abstract_pairs=cnt)))
