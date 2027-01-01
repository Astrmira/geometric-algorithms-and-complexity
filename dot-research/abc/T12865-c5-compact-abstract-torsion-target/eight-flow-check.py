import sys,json,itertools as it,collections as co
import sympy as sp
from sympy.matrices.normalforms import smith_normal_form
from sympy.polys.domains import ZZ
d=json.loads(sys.stdin.read())['best'];n=d['n'];F=[tuple(f) for f in d['faces']];A={tuple(e) for e in d['arcs']}
E=sorted({e for f in F for e in it.combinations(f,2)})
M=sp.zeros(len(E),len(F))
for j,f in enumerate(F):
 for i in range(3):M[E.index(f[:i]+f[i+1:]),j]=(-1)**i
D=smith_normal_form(M.T,domain=ZZ);diag=[abs(int(D[i,i])) for i in range(len(F))];assert diag==[1]*13+[2]
# q_i and p_i nodes, identify compatible endpoints while exact fixed reachability preserved
N=2*n;edges=[(n+i,j) for i,j in A];opt=[(i,n+i) for i in range(n)]
def canonical(parts):
 m={};return tuple(m.setdefault(x,len(m)) for x in parts)
def valid(p):
 k=max(p)+1
 Fd={(p[a],p[b]) for a,b in edges if p[a]!=p[b]};O=[(p[a],p[b]) for a,b in opt]
 if len(set(O))!=n or any(a==b for a,b in O):return False
 R=[0]*k
 for a,b in Fd:R[a]|=1<<b
 for j in range(k):
  for i in range(k):
   if R[i]>>j&1:R[i]|=R[j]
 if any(R[i]>>i&1 for i in range(k)):return False
 for i,(a,b) in enumerate(O):
  for j,(c,d) in enumerate(O):
   if ((b==c) or bool(R[b]>>c&1))!=((i,j) in A):return False
 return Fd,O
p0=tuple(range(N));assert valid(p0)
seen=set();best=p0
def dfs(p):
 global best
 if p in seen:return
 seen.add(p)
 if max(p)<max(best):best=p
 for a,b in it.combinations(range(max(p)+1),2):
  q=canonical(tuple(a if x==b else x for x in p))
  if valid(q):dfs(q)
dfs(p0)
Fd,O=valid(best);k=max(best)+1
def acy(subset):
 D=Fd|{O[i] for i in subset};R=[0]*k
 for a,b in D:R[a]|=1<<b
 for z in range(k):
  for y in range(k):
   if R[y]>>z&1:R[y]|=R[z]
 return not any(R[i]>>i&1 for i in range(k))
for r in range(n+1):
 for S in it.combinations(range(n),r):assert acy(S)==any(set(S)<=set(f) for f in F)
print(json.dumps({"input_optional_vertices":n,"Smith_H2":diag,"original_nodes":2*n,"best_identified_nodes":k,"partitions_explored":len(seen),"original_fixed_arcs":len(edges),"fixed_arcs":sorted(Fd),"optional_arcs":O,"map":best,"max_total_degree":max(sum(a==i or b==i for a,b in Fd|set(O)) for i in range(k)),"all_optional_subsets":2**n},sort_keys=True))
