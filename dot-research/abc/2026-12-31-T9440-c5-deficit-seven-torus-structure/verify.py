
import itertools as it,collections,time,hashlib,json
K=7;t0=time.time();H=collections.Counter();bad=collections.Counter();surv=[];rejected=collections.Counter()
def bits(x):return tuple(i for i in range(16)if x>>i&1)
def check(F):
 co=F[0];U=0
 for f in F:co&=f;U|=f
 # actual facet graph has <=2 common neighbors for any two distinct nonadjacent facets
 adj=[{j for j in range(K)if (F[i]&F[j]).bit_count()==3}for i in range(K)]
 if any(len(adj[i]&adj[j])>2 for i in range(K)for j in range(i)if j not in adj[i]):return
 chord=(sum(map(len,adj))//2)-K
 key=(co.bit_count(),U.bit_count(),chord);H[key]+=1
 ts=[F[i]^(F[i-1]&F[i]&F[(i+1)%K]) for i in range(K)]
 assert all(t.bit_count()==2 for t in ts)
 for i in range(K):
  for j in range(i):
   if (ts[i]&F[j]==ts[i] or ts[j]&F[i]==ts[j] or (j in adj[i] and (i-j)%K not in (1,K-1))) and ts[i]!=ts[j]:
    rejected["incompatible tight ownership"]+=1;return
   if ts[i]==ts[j] and ((F[i]|F[j])^ts[i]).bit_count()>3:
    rejected["same tight excessive link"]+=1;return
 # each actual tight pair's known link edge set must fit one triangle
 for t in set(ts):
  W={f^t for f,s in zip(F,ts)if t==s}
  U0=0
  for e in W:U0|=e
  if U0.bit_count()>3:rejected["tight-link union>3"]+=1;return
 # orientation after stripping common vertex; full dual chords constraints
 if co.bit_count()==1:
  L=[x^co for x in F];W=[]
  for i in range(K):
   a=bits(L[i])
   for j in adj[i]:
    if j>=i:continue
    b=bits(L[j]);e=tuple(x for x in a if x in b)
    x=next(k for k in a if k not in e);y=next(k for k in b if k not in e)
    W.append((i,j,1^(a.index(x)&1)^(b.index(y)&1)))
  d={0:0}
  while len(d)<K:
   for i,j,c in W:
    if i in d and j not in d:d[j]=d[i]^c
    if j in d and i not in d:d[i]=d[j]^c
  if any(d[i]^d[j]!=c for i,j,c in W):rejected["nonorientable link fragment"]+=1;return
 bad[key]+=1;surv.append(F)
def rec(F,n):
 if len(F)==K:
  if (F[-1]&F[0]).bit_count()!=3:return
  if any((F[i]&F[(i+2)%K]).bit_count()==3 for i in range(K)):return
  check(F);return
 for a in bits(F[-1]):
  for b in range(n+1):
   if F[-1]>>b&1:continue
   z=F[-1]^(1<<a)^(1<<b)
   if z in F:continue
   if len(F)>=2 and (F[-2]&z).bit_count()==3:continue
   rec(F+[z],max(n,b+1))
rec([15],4)
print("ALL",dict(sorted(H.items())))
print("SURV",dict(sorted(bad.items())))
print("REJECT",rejected,"TOTAL",sum(H.values()),len(surv),round(time.time()-t0,3))

empty=[]
for F in surv:
 co=F[0]
 for f in F:co&=f
 if co:continue
 L=[(F[i]^F[i-1])&F[i]for i in range(K)]
 assert len(set(L))==K and all(x.bit_count()==1 for x in L)
 assert all(F[i]==sum(L[(i-j)%K]for j in range(4))for i in range(K))
 empty.append(F)
assert len(empty)==24
assert sum(H.values())==3420 and len(surv)==876
assert H=={(0,7,0):1368,(0,7,1):168,(0,7,2):168,(1,8,0):1368,(1,8,1):168,(1,8,2):168,(2,9,0):12}
assert bad=={(0,7,0):24,(1,8,0):672,(1,8,1):168,(2,9,0):12}
raw=(json.dumps(surv,separators=(',',':'))+'\n').encode();assert len(raw)==23112 and hashlib.sha256(raw).hexdigest()=='3f6abd5c7e154c1264b560de3a4c14995c5bc642615ca130da1ab19c98ea965b'
print("SHA",len(raw),hashlib.sha256(raw).hexdigest())
