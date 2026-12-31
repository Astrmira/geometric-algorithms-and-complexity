import itertools as I,collections,json
from pathlib import Path
D=Path(__file__).parent
C=I.combinations
def edges(F):return frozenset(e for f in F for e in C(f,2))
def canon(F,n):return canonE(edges(F),n)
def canonE(E,n):
 d=collections.Counter(i for e in E for i in e);G=collections.defaultdict(list)
 for i in range(n):G[d[i]].append(i)
 ords=[list(I.permutations(G[z]))for z in sorted(G)];p=list(C(range(n),2));bits={e:i for i,e in enumerate(p)}
 def k(P):
  m={i:j for j,i in enumerate(P)};return sum(1<<bits[tuple(sorted((m[a],m[b])))]for a,b in E)
 return min(k(sum(P,()))for P in I.product(*ords))
def flip(F,e):
 a,b=e;Q=[f for f in F if a in f and b in f];assert len(Q)==2
 u,v=[next(i for i in f if i not in e)for f in Q]
 if tuple(sorted((u,v)))in edges(F):return
 return frozenset((F-set(Q))|{tuple(sorted((a,u,v))),tuple(sorted((b,u,v)))})
def grow(F,n):
 for f in sorted(F):
  yield frozenset((F-{f})|{tuple(sorted((*e,n)))for e in C(f,2)})
def indep(E,n):return max(len(J)for k in range(n+1)for J in C(range(n),k)if all(e not in E for e in C(J,2)))
def run():
 A=[frozenset(C(range(4),3))];allres=[]
 for n in range(5,9):
  B={};Q=[]
  def add(F):
   p=canon(F,n)
   if p not in B:B[p]=F;Q.append(F)
  for F in A:
   for G in grow(F,n-1):add(G)
  j=0;flips=0
  while j<len(Q):
   F=Q[j];j+=1
   for e in sorted(edges(F)):
    G=flip(F,e)
    if G is not None:add(G);flips+=1
  A=list(B.values());R=[]
  for F in A:
   E=edges(F);alpha=indep(E,n)
   k4=[J for J in C(range(n),4)if all(e in E for e in C(J,2))]
   pair=[[a,b]for a,b in C(k4,2)if not(set(a)&set(b))]
   R.append(dict(faces=sorted(F),edges=sorted(E),alpha=alpha,k4=k4,disjoint_k4=pair))
  print(n,len(A),flips,collections.Counter(x['alpha']for x in R),[(len(x['k4']),len(x['disjoint_k4']))for x in R if x['alpha']==2],flush=True);allres.append(dict(n=n,flips=flips,graphs=R))
 # Enumerate every alpha=2 subgraph of the three possible triangulation types by monotone edge deletion.
 M={};counts=[]
 for a in allres[-1]['graphs']:
  if a['alpha']!=2:continue
  E=frozenset(map(tuple,a['edges']));Q=[E];seen={E}
  for G in Q:
   less=False
   for e in sorted(G):
    H=G-{e}
    if any(all(f not in H for f in C(t,2))for t in C(range(8),3)):continue
    less=True
    if H not in seen:seen.add(H);Q.append(H)
   if not less:M[canonE(G,8)]=G
  counts.append(len(Q))
 assert sorted(counts)==[7,64,64] and sorted(map(len,M.values()))==[12,16]
 allres.append(dict(minimal_graphs=[sorted(E)for k,E in sorted(M.items())],deletion_counts=counts))
 (D/'planar8.json').write_text(json.dumps(allres,indent=2,sort_keys=True))
if __name__=='__main__':run()
