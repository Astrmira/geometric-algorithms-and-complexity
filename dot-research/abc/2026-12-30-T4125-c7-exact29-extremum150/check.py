import json,sys,itertools,sympy as s
from fractions import Fraction as F
from pathlib import Path
DATA=json.loads(sys.argv[1]) if len(sys.argv)>1 else json.loads(Path(__file__).with_name("data.json").read_text())
banks=DATA["banks"]
x=s.symbols("x")
def allproof(B):
 w=B['word'];D=int(B['D']);tt=list(map(int,B['times']));C=[list(map(int,q)) for q in B['coeff']];N=len(C)
 assert len(w)==len(tt)==150 and N==29 and all(a<b for a,b in zip(tt,tt[1:]))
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

# Exact independent replay of the two-contact perturbation.
B=banks[0];D=int(B['D']);T=[F(int(t),D) for t in B['times']];C=[[F(int(z),D) for z in q] for q in B['coeff']]
CC=[q[:] for q in C];full=B['word'];windows={};events=DATA['events']
for e in events:
 a,b=[ord(c)-65 for c in e['canonicalPair']];j=full.index(e['canonicalPair']*2);u=F(e['time']);ss=list(map(F,e['split']))
 assert T[j:j+4]==ss
 eps=(ss[-1]-ss[0])/4
 assert ss==[u-2*eps,u-eps/2,u+eps/2,u+2*eps] and eps>0
 rr=[u-eps,u,u+eps];r=[-rr[0]*rr[1]*rr[2],rr[0]*rr[1]+rr[0]*rr[2]+rr[1]*rr[2],-sum(rr),F(1)]
 delta=C[b][3]-C[a][3];assert delta>0
 assert [C[b][k]-C[a][k] for k in range(4)]==[delta*z for z in r]
 r0=[-u**3,3*u*u,-3*u,F(1)];CC[a]=[C[b][k]-delta*r0[k] for k in range(4)];windows[j]=(u,a,b,eps)
t=[];w='';ties={};i=0
while i<len(full):
 if i in windows:
  u,a,b,e=windows[i];ties[len(t)]=b;t.append(u);w+=chr(65+a);i+=4
 else:t.append(T[i]);w+=full[i];i+=1
assert len(t)==144 and all(a<b for a,b in zip(t,t[1:]))
def ev(q,u):return sum(q[k]*u**k for k in range(4))
gaps=[]
for i,(c,u) in enumerate(zip(w,t)):
 a=ord(c)-65;v=ev(CC[a],u)
 for j,q in enumerate(CC):
  if j==a:continue
  g=v-ev(q,u)
  if ties.get(i)==j:assert g==0
  else:assert g>0;gaps.append(g)
assert min(gaps)==F(B['construction']['collapsed_min_gap'])
print(json.dumps(dict(collapsed_samples=len(t),designated_ties=len(ties),strict_outsider_comparisons=len(gaps),collapsed_min_gap=str(min(gaps)),two_exact_three_root_splits=True)))
def canon(w):
 d={}
 return ''.join(d.setdefault(c,chr(65+len(d))) for c in w)
q=[c for c in full if c not in DATA['new_labels']]
q=''.join(c for i,c in enumerate(q) if not i or c!=q[i-1])
assert canon(q)==DATA['parent_word']
print(json.dumps(dict(deleted=DATA['new_labels'],parent_length=len(q),gain=len(full)-len(q))))