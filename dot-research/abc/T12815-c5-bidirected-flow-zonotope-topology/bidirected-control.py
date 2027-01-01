import itertools as it,collections as co,json,math
from functools import reduce
def rank_mod(cols,p):
 basis={}
 for Q in cols:
  Q=dict(Q)
  while Q:
   h=max(Q);a=Q[h]
   if h in basis:
    D=basis[h]
    for i,v in D.items():
     z=(Q.get(i,0)-a*v)%p
     if z:Q[i]=z
     elif i in Q:del Q[i]
   else:
    inv=pow(a,-1,p);basis[h]={i:v*inv%p for i,v in Q.items()};break
 return len(basis)
def hmod(F,p):
 Fs=co.defaultdict(list)
 for s in F:Fs[s.bit_count()-1].append(s)
 ranks={}
 for d in sorted(Fs):
  if d<0:ranks[d]=0;continue
  pre={s:i for i,s in enumerate(Fs[d-1])};cols=[]
  for s in Fs[d]:
   t=s;sign=1;col={}
   while t:
    b=t&-t;t^=b;col[pre[s^b]]=sign%p;sign=-sign
   cols.append(col)
  ranks[d]=rank_mod(cols,p)
 return {d:len(Fs[d])-ranks[d]-ranks.get(d+1,0) for d in Fs if len(Fs[d])-ranks[d]-ranks.get(d+1,0)}

import random
rng=random.Random(9)
def check(n,E,weights):
 arcs=[(a,b) for a,b in E for a,b in ((a,b),(b,a))];m=len(arcs);M=(1<<m)-1
 def acyclic(S):
  A=[0]*n
  for k,(a,b) in enumerate(arcs):
   if S>>k&1:A[a]|=1<<b
  for k in range(n):
   for i in range(n):
    if A[i]>>k&1:A[i]|=A[k]
  return not any(A[i]>>i&1 for i in range(n))
 acy=[acyclic(S) for S in range(M+1)];cnt=co.Counter();betti=co.Counter();faces=0
 for J in range(1,M+1):
  fixed=M^J
  if not acy[fixed]:cnt['void']+=1;continue
  par=list(range(n))
  def find(x):
   while par[x]!=x:x=par[x]
   return x
  for j,(a,b) in enumerate(E):
   if (J>>(2*j)&3)==3:par[find(a)]=find(b)
  A=[0]*n
  for j,(a,b) in enumerate(arcs):
   if fixed>>j&1:A[find(a)]|=1<<find(b)
  for k in range(n):
   for i in range(n):
    if A[i]>>k&1:A[i]|=A[k]
  valid=not any(A[i]>>i&1 for i in range(n))
  r=n-len({find(i) for i in range(n)});expected={r-1:1} if valid else {}
  S=J;F=set()
  while 1:
   if acy[fixed|S]:F.add(S)
   if not S:break
   S=(S-1)&J
  faces+=len(F)
  if any(J>>i&1 and all((z|1<<i) in F for z in F) for i in range(m)):
   assert not valid;cnt['cone']+=1;continue
  assert hmod(F,2)==hmod(F,3)==expected
  cnt['rank_both']+=1
  if valid:
   cnt['covectors']+=1
   betti[sum(weights[i] for i in range(m) if J>>i&1)-r-1]+=1
 return {'n':n,'edges':E,'weights':weights,'n_J':M,'optional_faces':faces,'counts':dict(cnt),'link_betti':dict(sorted(betti.items()))}
res=[]
for n in range(2,5):
 E=list(it.combinations(range(n),2))
 for mask in range(1,1<<len(E)):
  G=[e for j,e in enumerate(E) if mask>>j&1]
  w=[rng.randrange(1,5) for _ in range(2*len(G))]
  res.append(check(n,G,w))
 print('n',n,'graphs',len(res),flush=True)
for i in range(10):
 E=sorted(rng.sample(list(it.combinations(range(5),2)),6));w=[rng.randrange(1,5) for _ in range(12)];res.append(check(5,E,w))
print(json.dumps(res,sort_keys=True))
