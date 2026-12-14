from itertools import combinations
from collections import Counter
def bits(m):
 while m:
  yield (m&-m).bit_length()-1;m&=m-1
def conn(m):
 if not m:return True
 f=m&-m;seen=0
 while f:
  v=f&-f;seen|=v; f=(f|G[v.bit_length()-1])&m&~seen
 return seen==m
def cyc(m):return conn(m) and all((G[i]&m).bit_count()==2 for i in bits(m))
def edges(m):return {(1<<i)|(1<<j) for i,j in combinations(bits(m),2) if G[i]>>j&1}
def facets(m):
 x=m;F=[]
 while x:
  if x.bit_count()>=3 and cyc(x) and conn(m^x):F.append(x)
  x=(x-1)&m
 if len(F)!=2+len(edges(m))-m.bit_count():return []
 if Counter(e for f in F for e in edges(f))!=Counter({e:2 for e in edges(m)}):return []
 return F
def compatible(a,b):
 s=a&b
 if s.bit_count()<2:return True
 if s.bit_count()==2:return conn(s)
 return s in faces[a] and s in faces[b]
import sys
sites=65535
pairs=[(i,j,(1<<i)|(1<<j)) for i,j in combinations(range(16),2)]
allT=[(i,j,k,(1<<i)|(1<<j)|(1<<k)) for i,j,k in combinations(range(16),3)]
def lin(traces,cells):
 # t is a test triangle; label u is a containing exact trace.
 # The same crossing variables are used for ALL test triangles.
 fac=set(cells)
 family=sorted(ge|traces|fac)
 ids={};pivots={}
 def var(k):return 1<<ids.setdefault(k,len(ids)+1)
 for u in sorted(traces|fac):
  ok=set()
  for y in family:
   if u&y:continue
   for i,j in combinations(bits(y),2):ok.add((i,j,(1<<i)|(1<<j)))
  a=u&-u
  for i,j in combinations(bits(u^a),2):
   t=a|(1<<i)|(1<<j)
   be=[(k,m,(1<<k)|(1<<m)) for k,m in combinations(bits(t),2)]
   for p,q,e in sorted(ok):
    v=var((u,t,p))^var((u,t,q))
    for k,m,b in be:v^=var((min(e,b),max(e,b)))^int(p<k<q<m)
    while v>1:
     d=v.bit_length()
     if d not in pivots:
      pivots[d]=v;break
     v^=pivots[d]
    if v==1:return False
 return True

def cell_triples(m):
 return {1<<v|ne for f in faces[m] for v in bits(f) for ne in [f&G[v]] if ne.bit_count()==2}
def solve(H,w,idx,strong=True):
 global ge,G,faces
 G=[sites^(1<<i)^h for i,h in enumerate(H)];ge=edges(sites)
 assert len(ge)==66
 T={t for i,j,k,t in allT if (H[i]&H[j]&H[k]).bit_count()>=2}
 if not lin(T,[]):return 'baseline'
 faces={m:f for m in map(int,w.split()) if (f:=facets(m))}
 C=sorted(faces,key=int.bit_count,reverse=True)
 cuts={m:cell_triples(m) for m in C}
 targets=set(ge)
 for i,j,e in pairs:
  if e not in ge:
   q=sum(t^e for t in T if e&t==e)
   targets|={q|(1<<i),q|(1<<j)}
 masks=[sum(1<<i for i,m in enumerate(C) if t&m==t) for t in sorted(targets)]
 conflicts=[sum(1<<j for j,b in enumerate(C) if a!=b and not compatible(a,b)) for a in C]
 stats=Counter()
 def dfs(yes,avail,traces):
  stats['nodes']+=1
  D=[w&avail for w in masks if not w&yes]
  if not D:return True
  if strong:
   if not all(D):return False
   extra=set()
   for d in D:
    extra.update(set.intersection(*(cuts[C[i]] for i in bits(d))))
   if extra-traces:
    traces=traces|extra
    if not lin(traces,[C[j] for j in bits(yes)]):
     stats['prunes']+=1;return False
  x=min(D,key=int.bit_count)
  while x:
   v=x&-x;x^=v;i=v.bit_length()-1
   avail^=v
   nt=traces|cuts[C[i]]
   if strong and not lin(nt,[C[j] for j in bits(yes|v)]):
    stats['prunes']+=1;continue
   if dfs(yes|v,avail&~conflicts[i],nt):return True
  return False
 res=dfs(0,(1<<len(C))-1,T)
 return ' '.join(map(str,[len(C),stats['nodes'],stats['prunes'],'survived' if res else 'excluded']))
if __name__=='__main__':
 reps=open(sys.argv[1]).read().splitlines()
 cells=open(sys.argv[2]).read().splitlines()
 assert len(reps)==len(cells)
 for idx,(l,w) in enumerate(zip(reps,cells)):
  H=list(map(int,l.split()[1:]));assert len(H)==16
  print(idx,solve(H,w,idx,False),solve(H,w,idx),flush=True)
