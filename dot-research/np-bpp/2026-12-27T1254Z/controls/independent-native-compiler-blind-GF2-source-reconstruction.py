"""One fixed proper exact5 n6 source -> 2100 physical rows, raw-only GF2 quotient.
No random lift or rank-safety claim; explicit base reconstruction control.
"""
from collections import defaultdict,Counter
from itertools import permutations,product
from random import Random
n=6;rng=Random(20261229);neg=[set(rng.sample(range(5),2)) for _ in range(n)];source=[]
for lev in range(5):
 p=list(range(n));rng.shuffle(p);source.extend(tuple((v,int(lev not in neg[v])) for v in p[i:i+3]) for i in range(0,n,3))
m=len(source);assert len({tuple(sorted(r)) for r in source})==m
occ=defaultdict(list);R=[];V=0
def new():
 global V
 x=V;V+=1;return x
def zero():
 z,p,r,s,t=[new() for _ in range(5)]
 R.extend([(p,r,z),(p,r,s),(z,s,t)])
 return z
hrows=[]
for line in source:
 hs=[]
 for v,sgn in line:
  a,b,h,l=[new() for _ in range(4)]
  z,zp=zero(),zero()
  R.append((a,b,z));occ[v].append((a,b,zp))
  R.append((h,b if sgn else a,l));hs.append(h)
 R.append(tuple(hs))
for v,os in occ.items():
 for i,(a,b,zp) in enumerate(os):R.append((a,os[(i+1)%len(os)][1],zp))
assert V==42*m and len(R)==28*m
base=R;v0=V
R=[tuple(v+k*v0 for v in r) for k in range(3) for r in base];V*=3
cnt=Counter(v for r in base for v in r)
for v in range(v0):
 for _ in range(3-cnt[v]):
  u,w=new(),new()
  for k in range(3):R.append((v+k*v0,u,w))
assert V==210*m and len(R)==V and Counter(v for r in R for v in r)=={v:3 for v in range(V)}
# Solver receives ONLY raw rows and N. No occurrence or base-label metadata.
def echelon(raw):
 bas={}
 for x,b in raw:
  while x:
   i=(x&-x).bit_length()-1
   if i in bas:
    y,c=bas[i];x^=y;b^=c
   else:bas[i]=(x,b);break
  if not x:assert b==0
 return bas
def expressions(n,bas):
 free=[i for i in range(n) if i not in bas];out={v:(1<<j,0) for j,v in enumerate(free)}
 for i in sorted(bas,reverse=True):
  x,b=bas[i];x^=1<<i;k=0
  while x:
   j=(x&-x).bit_length()-1;x^=1<<j
   f,a=out[j];k^=f;b^=a
  out[i]=(k,b)
 return [out[i] for i in range(n)],len(free)
def solver(R,N):
 orig=echelon((sum(1<<v for v in r),1) for r in R);expr,d=expressions(N,orig)
 assert d==56*(N//210)
 # Purely actual exact-one constant propagation on affine normal chart.
 pin=set()
 while True:
  changed=False
  for r in R:
   constants=[(v,b) for v in r for f,b in [expr[v]] if f==0]
   for v,b in constants:
    if b==1:
     for u in r:
      if u==v:continue
      f,c=expr[u]
      if f==0:assert c==0
      else:
       pin.add((f,c));changed=True
  if not changed:break
  # Change coordinates of current chart, using constraints on CURRENT coordinates.
  P=echelon(pin);Z,newd=expressions(d,P);out=[]
  for f,b in expr:
   x=0
   while f:
    j=(f&-f).bit_length()-1;f^=1<<j
    a,c=Z[j];x^=a;b^=c
   out.append((x,b))
  expr,d=out,newd;pin=set()
 # Constant/one-dimensional rows must be true for every remaining local state.
 lines=set()
 for r in R:
  a=[expr[v] for v in r];forms={x for x,b in a if x}
  if len(forms)<=1:
   assert all(sum(b^(t if x else 0) for x,b in a)==1 for t in (0,1));continue
  assert len(forms)==3 and a[0][0]^a[1][0]^a[2][0]==0
  lines.add(tuple(sorted(a)))
 deg=Counter(x for row in lines for x,b in row)
 dropped={row for row in lines if sum(deg[x]==1 for x,b in row)>=2}
 remain=lines-dropped
 dg=Counter(x for row in remain for x,b in row)
 clause=[row for row in remain if all(dg[x]>1 for x,b in row)]
 hn={x for row in clause for x,b in row}
 select={}
 for row in remain:
  if row in clause:continue
  H=[(x,b) for x,b in row if x in hn];assert len(H)==1
  (h,hb)=H[0];other=[(x,b) for x,b in row if x!=h]
  sf=[(x,b) for x,b in other if dg[x]>1];assert len(sf)==1
  select[h]=(hb,sf[0],next((x,b) for x,b in other if dg[x]==1))
 out=[]
 for row in clause:
  rr=[]
  for h,b in row:
   hb,(v,s),leaf=select[h];assert b==hb
   rr.append((v,s))
  out.append(rr)
 names=sorted({v for r in out for v,s in r});mp={v:i for i,v in enumerate(names)}
 cnf=[[(mp[v],s) for v,s in rr] for rr in out]
 # Find a word in the reconstructed source (tiny fixed control only); no hidden source labels.
 sat=next(bits for bits in product((0,1),repeat=len(names)) if all(any(bits[v]==s for v,s in row) for row in cnf))
 vals={v:sat[j] for v,j in mp.items()}
 for row in clause:
  choice=next(h for h,b in row if vals[select[h][1][0]]==select[h][1][1])
  for h,hb in row:
   phys=int(h==choice);vals[h]=phys^hb
   _,(v,s),(lx,lb)=select[h]
   negbit=vals[v]^s
   assert not (phys and negbit)
   vals[lx]=(1-phys-negbit)^lb
 for row in dropped:
  shared=[(x,b) for x,b in row if deg[x]>1]
  assert len(shared)<=1
  if shared:
   a,ab=shared[0]
   if a not in vals:vals[a]=ab # physical anchor 0 if it was free
   remaining=1-(vals[a]^ab)
  else:remaining=1
  for x,b in row:
   if x not in [a for a,b in shared]:
    assert x not in vals;vals[x]=remaining^b;remaining=0
  assert remaining==0
 P=echelon(vals.items());Z,free=expressions(d,P);z=sum(b<<i for i,(f,b) in enumerate(Z))
 x=[b^((f&z).bit_count()%2) for f,b in expr]
 assert sum(x)==N//3 and all(sum(x[v] for v in r)==1 for r in R)
 return cnf,len(dropped),d,sum(x)
cnf,removed,d,W=solver(R,V);assert len(cnf)==m and len({v for row in cnf for v,s in row})==n
orig={tuple(sorted(r)) for r in source};match=False
for p in permutations(range(n)):
 for bits in product((0,1),repeat=n):
  x={tuple(sorted((p[v],s^bits[v]) for v,s in r)) for r in cnf}
  if x==orig:match=True;break
 if match:break
assert match
print('PASS raw rows',V,'initial rank-nullity',56*m,'private rank2 rows removed',removed,'recovered',n,'variables',m,'signed clauses','source isomorphic up to gauge/permutation',match,'exact physical W',W,'D',0,'row checks',V)
