from itertools import combinations as C,permutations
from collections import Counter,defaultdict
import json,hashlib
K=6
def bits(x):return tuple(i for i in range(16)if x>>i&1)
def mask(x):return sum(1<<i for i in x)
def orient(F):
 adj=defaultdict(list)
 for i,j in C(range(len(F)),2):
  if (F[i]&F[j]).bit_count()!=3:continue
  a,b=bits(F[i]),bits(F[j]);u=next(v for v in a if not(F[j]>>v&1));v=next(v for v in b if not(F[i]>>v&1));c=1^(a.index(u)&1)^(b.index(v)&1);adj[i].append((j,c));adj[j].append((i,c))
 d={}
 for i in range(len(F)):
  if i in d:continue
  d[i]=0;st=[i]
  while st:
   v=st.pop()
   for w,c in adj[v]:
    if w in d:
     if d[w]!=d[v]^c:return False
    else:d[w]=d[v]^c;st.append(w)
 return True
def components(G):
 todo=set(G);A=[]
 while todo:
  v=todo.pop();S={v};todo0=[v]
  while todo0:
   u=todo0.pop()
   for z in G[u]:
    if z in todo:todo.remove(z);S.add(z);todo0.append(z)
  A.append(S)
 return A
cnt=Counter();surv=[]
def check(F):
 co=F[0]
 for f in F:co&=f
 if co:return
 cnt['empty']+=1
 adj=[{j for j in range(K)if (f&F[j]).bit_count()==3}for f in F]
 if any(len(adj[i]&adj[j])>2 for i in range(K)for j in range(i)if j not in adj[i]):return
 if sum(map(len,adj))//2>7:return
 cnt['adj']+=1
 if not orient(F):cnt['nonorientable']+=1;return
 cnt['orient']+=1
 t=[f^(F[i-1]&f&F[(i+1)%K])for i,f in enumerate(F)];assert all(x.bit_count()==2 for x in t)
 for i,j in C(range(K),2):
  if ((F[i]&t[j])==t[j] or (F[j]&t[i])==t[i] or (j in adj[i]and (j-i)%K not in (1,K-1))) and t[i]!=t[j]:cnt['ownership']+=1;return
 cnt['ownership_pass']+=1
 bad0={F[i]&F[(i+1)%K]for i in range(K)}
 for e in set(t):
  L=[f^e for f,x in zip(F,t)if x==e];U=0
  for q in L:U|=q
  cnt[('union',U.bit_count(),len(L))]+=1
  if U.bit_count()!=4 or len(L)!=2 or L[0]&L[1]:continue
  # two disjoint e-link edges, complete the virtual C4 by its two
  # possible squares. Original residual C6 t_i=e are exactly common facets.
  ok=True
  for g in set(t)-{e}:
   A=0
   for f,x in zip(F,t):
    if x==g:A|=f^g
   if A.bit_count()>3:ok=False;break
  if not ok:continue
  cnt['candidate_virtual']+=1
  a,b=bits(L[0]);c,d=bits(L[1]);
  for pair in ((c,d),(d,c)):
   q=[a,b,*pair];Q4=[e|mask((q[i],q[(i+1)%4]))for i in range(4)]
   # make actual original facet species: shared zero, other C6 true t,
   # other C4 complement e.
   Q=sorted(set(F)|set(Q4));HH={f:(0 if t[i]==e else t[i])for i,f in enumerate(F)}
   for f in Q4:
    if f in HH:
     if HH[f]!=0:raise AssertionError('unexpected overlap')
    else:HH[f]=f^e
   bad4={Q4[i]&Q4[(i+1)%4]for i in range(4)}
   if bad0&bad4:cnt['overlap_ridge']+=1;continue
   Bad=bad0|bad4
   # actual true H/N status for all known facets
   Ed={}
   conflict=False
   for f in Q:
    for pair0 in C(bits(f),2):
     g=mask(pair0);status=int(g==HH[f])
     if g in Ed and Ed[g]!=status:conflict=True
     Ed[g]=status
   if conflict:cnt['status']+=1;continue
   R=Counter(mask(t0)for f in Q for t0 in C(bits(f),3))
   if max(R.values())>2:cnt['ridge']+=1;continue
   if any(R[B]!=2 for B in Bad):cnt['bad_not_two']+=1;continue
   if not orient(Q):cnt['orient']+=1;continue
   for g,x in Ed.items():
    if not x:continue
    LL=0
    for f,h in HH.items():
     if h==g:LL|=f^g
    if LL.bit_count()>3:conflict=True;break
   if conflict:cnt['link']+=1;continue
   for f,g in C(Q,2):
    t0=f&g
    if t0.bit_count()==3 and t0 not in Bad and not any(Ed[mask(x)]for x in C(bits(t0),2)):conflict=True;break
   if conflict:cnt['unmarked_bad']+=1;continue
   for g in Ed:
    E=[bits(f^g)for f in Q if f&g==g];G=defaultdict(set)
    for a,b in E:G[a].add(b);G[b].add(a)
    if max(map(len,G.values()),default=0)>2:conflict=True;break
    cs=components(G);cy=[s for s in cs if all(len(G[v])==2 for v in s)]
    if cy and (len(cy)!=1 or len(cy[0])!=len(G)or (len(cy[0])==3 and not Ed[g])):conflict=True;break
   if conflict:cnt['edge_link']+=1;continue
   surv.append((F,e,Q4));cnt['survive']+=1
def rec(F,n):
 if len(F)==K:
  if (F[-1]&F[0]).bit_count()!=3:return
  if any((F[i]&F[(i+2)%K]).bit_count()==3 for i in range(K)):return
  check(F);return
 for a in bits(F[-1]):
  for b in range(n+1):
   if F[-1]>>b&1:continue
   z=F[-1]^(1<<a)^(1<<b)
   if z in F or (F[-2]&z).bit_count()==3:continue
   rec(F+[z],max(n,b+1))
rec([15,23,54],6)
raw=(json.dumps(surv,separators=(',',':'))+'\n').encode()
print('D10_C4C6_EMPTY',cnt,len(surv),len(raw),hashlib.sha256(raw).hexdigest(),flush=True)
print(surv,flush=True)
