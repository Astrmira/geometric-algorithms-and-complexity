"""Independent exact complete rank-zero owner-free arc orientation recognizer.
Saturated Smith kernel, actual parity support graph and shared XOR. SymPy.
Predeclared 3 ring bases and 12 proper random 9-material cubic candidates;
exhaustively compare orientations of accepted small candidates.
"""
import sympy as S
from sympy.matrices.normalforms import smith_normal_decomp
from collections import defaultdict,deque,Counter
from random import Random
from itertools import product
class DS:
 def __init__(self,n):self.p=list(range(n))
 def f(self,x):
  while self.p[x]!=x:x=self.p[x]
  return x
 def u(self,a,b):self.p[self.f(a)]=self.f(b)
 def count(self):return len({self.f(i) for i in range(len(self.p))})
def count(R,O):
 n=len(R);orig=DS(n);q=DS(n);succ=defaultdict(list)
 for r,b in zip(R,O):
  a,c,d=r if b==0 else (r[0],r[2],r[1])
  orig.u(a,c);orig.u(a,d)
  for u,v in ((a,c),(c,d),(d,a)):succ[u].append(v)
 for vs in succ.values():
  for x in vs[1:]:q.u(x,vs[0])
 return q.count()-orig.count()
def solve(R):
 n=len(R);A=S.Matrix([[int(v in r) for v in range(n)] for r in R]);D,L,U=smith_normal_decomp(A,domain=S.ZZ)
 assert D==L*A*U and abs(U.det())==1
 rank=sum(D[i,i]!=0 for i in range(n));d=n-rank;K=U[:,rank:];assert A*K==S.zeros(n,d)
 masks=[tuple(int(K[v,j])%2 for v in range(n)) for j in range(d)]
 # independently verify mod2 independence
 bas={}
 for mask in masks:
  x=sum(b<<i for i,b in enumerate(mask))
  while x and x.bit_length()-1 in bas:x^=bas[x.bit_length()-1]
  assert x;bas[x.bit_length()-1]=x
 rows=[];nb=n
 for mask in masks:
  adj=defaultdict(list);zero=DS(n);act=[]
  for i,r in enumerate(R):
   sel=[v for v in r if mask[v]];assert len(sel) in (0,2)
   if not sel:
    zero.u(r[0],r[1]);zero.u(r[0],r[2])
   else:
    a,b=sel;adj[a].append(b);adj[b].append(a);act.append((i,a,b,next(v for v in r if not mask[v])))
  sign={};pvar={}
  for v in range(n):
   if not mask[v] or v in sign:continue
   f=nb;nb+=1;sign[v]=0;pvar[v]=f;Q=deque([v])
   while Q:
    u=Q.popleft()
    for w in adj[u]:
     if w in sign:
      if sign[w]==sign[u]:return d,None
     else:sign[w]=sign[u]^1;pvar[w]=f;Q.append(w)
  zvar={}
  for i,a,b,z in act:
   q=zero.f(z)
   if q not in zvar:zvar[q]=nb;nb+=1
   if sign[a]:a,b=b,a
   assert pvar[a]==pvar[b] and sign[a]==0 and sign[b]==1
   rhs=int((R[i].index(b)-R[i].index(a))%3!=1)
   rows.append(((1<<i)|(1<<pvar[a])|(1<<zvar[q]),rhs))
 bas={}
 for x,b in rows:
  while x and x.bit_length()-1 in bas:
   y,z=bas[x.bit_length()-1];x^=y;b^=z
  if not x:
   if b:return d,None
  else:bas[x.bit_length()-1]=(x,b)
 val=0
 for i in sorted(bas):
  x,b=bas[i];b^=(x&val).bit_count()%2
  if b:val|=1<<i
 assert all((x&val).bit_count()%2==b for x,b in rows)
 O=[(val>>i)&1 for i in range(n)];assert count(R,O)==d
 return d,O
for m in (4,6,8):
 R=[(a%m,m+i,2*m+i) for i in range(m) for a in (i,i+1,i+2)]
 d,O=solve(R);assert d==m+1 and O is not None
 print('ring',m,'d',d,'accepted')
tried=0;accepted=0;reject=0;skipped=0
for seed in range(12):
 n=9;rng=Random(seed);R=[]
 for _ in range(3):
  p=list(range(n));rng.shuffle(p);R.extend(tuple(p[i:i+3]) for i in range(0,n,3))
 if len({tuple(sorted(r)) for r in R})<n:skipped+=1;continue
 d,O=solve(R)
 exists=any(count(R,q)==d for q in product((0,1),repeat=n))
 assert exists==(O is not None)
 tried+=1;accepted+=exists;reject+=not exists
print('PASS small full search',tried,'accepted',accepted,'rejected',reject,'predeclared duplicate-row skips',skipped)
