import itertools as it,collections as co,random,json
rng=random.Random(20270101)
import sys
F0={tuple(t) for t in json.loads(sys.stdin.read())['faces']}
def edges(F):return {e for f in F for e in it.combinations(f,2)}
def normalize(F):
 V=sorted({i for f in F for i in f});mp={v:i for i,v in enumerate(V)}
 return tuple(sorted(tuple(mp[i] for i in f) for f in F))
def manifold(F):
 ed=co.Counter(e for f in F for e in it.combinations(f,2));V=sorted(set(i for f in F for i in f))
 if set(ed.values())!={2} or len(V)-len(ed)+len(F)!=1:return False
 for i in V:
  A=co.defaultdict(set)
  for f in F:
   if i not in f:continue
   a,b=[j for j in f if j!=i];A[a].add(b);A[b].add(a)
  if any(len(v)!=2 for v in A.values()):return False
  seen={next(iter(A))};Q=list(seen)
  for a in Q:
   for b in A[a]:
    if b not in seen:seen.add(b);Q.append(b)
  if len(seen)!=len(A):return False
 return True
def contract(F,u,v):
 return normalize({tuple(sorted({u if i==v else i for i in f})) for f in F if len({u if i==v else i for i in f})==3})
def represent(F):
 n=max(max(t) for t in F)+1;E=edges(F);Fn=set(F)
 bad=[t for t in it.combinations(range(n),3) if t not in Fn and all(e in E for e in it.combinations(t,2))]
 # parity relations on forced edge orientations
 A=co.defaultdict(list)
 def eq(e,f,b):A[e].append((f,b));A[f].append((e,b))
 for a,b,c in bad:eq((a,b),(b,c),0);eq((a,b),(a,c),1)
 comp={};val={};N=0
 for e in A:
  if e in comp:continue
  comp[e]=N;val[e]=0;Q=[e]
  for q in Q:
   for r,b in A[q]:
    u=val[q]^b
    if r in comp:
     if comp[r]!=N or val[r]!=u:return None
    else:val[r]=u;comp[r]=N;Q.append(r)
  N+=1
 # test all component flips, unforced edges absent
 for S in range(1<<N):
  oo={e:val[e]^(S>>comp[e]&1) for e in comp}
  good=True
  for a,b,c in F:
   z=[oo.get((a,b)) ,oo.get((b,c)),oo.get((a,c))]
   if None not in z and z[0]==z[1] and z[0]!=z[2]:good=False;break
  if not good:continue
  D=[[0]*n for _ in range(n)]
  for a,b in it.combinations(range(n),2):
   if (a,b) not in E:D[a][b]=D[b][a]=1
   elif (a,b) in oo:
    x,y=(a,b) if oo[a,b]==0 else (b,a);D[x][y]=1
  # exact all subsets
  def acy(I):
   Q=list(I)
   while Q:
    j=next((j for j in Q if not any(D[l][j] for l in Q)),None)
    if j is None:return False
    Q.remove(j)
   return True
  for k in range(n+1):
   for I in it.combinations(range(n),k):
    face=any(set(I)<=set(f) for f in F)
    if acy(I)!=face:good=False;break
   if not good:break
  if good:return {'n':n,'faces':list(F),'arcs':[(i,j) for i in range(n) for j in range(n) if D[i][j]],'forbidden_triples':bad,'forced_edge_count':len(comp)}
 return None
seen=set();res=[];best=99;bestresult=None
def dfs(F):
 global best,bestresult
 if F in seen:return
 seen.add(F);n=max(max(t) for t in F)+1
 r=represent(F)
 if r and n<best:
  best=n;bestresult=r
 if n<=6:return
 cand=[]
 for u,v in edges(F):
  G=contract(F,u,v)
  if len(G)==len(F)-2 and manifold(G):cand.append(G)
 for G in set(cand):dfs(G)
dfs(normalize(F0));print(json.dumps({'searched':len(seen),'best':bestresult},sort_keys=True))
