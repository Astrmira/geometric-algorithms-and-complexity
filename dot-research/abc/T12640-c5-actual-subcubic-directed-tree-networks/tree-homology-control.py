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

shapes=[(1,[]),(2,[(0,1)]),(3,[(0,1),(1,2)]),(4,[(0,1),(1,2),(2,3)]),(4,[(0,1),(0,2),(0,3)]),(5,[(0,1),(1,2),(2,3),(3,4)]),(5,[(0,1),(0,2),(0,3),(3,4)])]
def check(k,ed):
 n=3*k-1;M=(1<<n)-1
 def acyclic(s):
  reach=s&((1<<k)-1)
  for _ in range(k):
   v=reach
   for i,(a,b) in enumerate(ed):
    if s>>(2*k+i)&1 and reach>>a&1:v|=1<<b
   if v==reach:break
   reach=v
  return not (reach&(s>>k))
 # mask B group precisely; reach only first k bits anyway.
 acy=[acyclic(s) for s in range(M+1)]
 out=co.Counter();faces0=0;betti=co.Counter()
 indeg=co.Counter(b for a,b in ed);outdeg=co.Counter(a for a,b in ed)
 for J in range(1,M+1):
  A=[bool(J>>i&1) for i in range(k)];B=[bool(J>>(k+i)&1) for i in range(k)]
  E=[bool(J>>(2*k+i)&1) for i in range(k-1)]
  good=all(a or b for a,b in zip(A,B)) and all(E[i]==(B[a] and A[b]) for i,(a,b) in enumerate(ed))
  c=sum(a and b for a,b in zip(A,B));expected={c-1:1} if good else {}
  fixed=M^J
  if not acy[fixed]:assert not expected;out['void']+=1;continue
  F=set();S=J
  while 1:
   if acy[fixed|S]:F.add(S)
   if not S:break
   S=(S-1)&J
  faces0+=len(F)
  if any(J>>i&1 and all((z|1<<i) in F for z in F) for i in range(n)):
   assert not expected;out['cone']+=1;continue
  assert hmod(F,2)==hmod(F,3)==expected
  out['rank_both']+=1
  if expected:
   out['sphere']+=1
   m=sum((13-indeg[i] if A[i] else 0)+(13-outdeg[i] if B[i] else 0) for i in range(k))+sum(E)
   r=sum(B[a] or A[b] for a,b in ed)
   assert m==13*(k+c)-r
   betti[m-c-1]+=1
 assert out['sphere']==3**k
 return {'k':k,'cases':M,'optional_faces':faces0,'counts':dict(out),'betti':dict(sorted(betti.items()))}
results=[]
for k,es in shapes:
 for bits in range(1<<len(es)):
  ed=[(b,a) if bits>>i&1 else (a,b) for i,(a,b) in enumerate(es)]
  r=check(k,ed);r['edges']=ed;results.append(r)
 print(k,es,len(results),flush=True)
print(json.dumps(results,sort_keys=True))
