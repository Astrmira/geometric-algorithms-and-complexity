import json
from math import gcd
from fractions import Fraction as F
from itertools import combinations
from collections import defaultdict,Counter
from functools import cmp_to_key
from pathlib import Path
def norm(X,Y,D):
 if D<0:X,Y,D=-X,-Y,-D
 g=gcd(gcd(abs(X),abs(Y)),D)
 return X//g,Y//g,D//g
def det(a,b,c):
 x,y,z=a;u,v,w=b;r,s,t=c
 return x*(v*t-w*s)-y*(u*t-w*r)+z*(u*s-v*r)
def line(a,b):
 x,y,z=a;u,v,w=b
 return y*w-z*v,z*u-x*w,x*v-y*u
def meet(p,q):
 a,b,c=p;u,v,w=q
 return norm(b*w-c*v,c*u-a*w,a*v-b*u)
def direction(a,b):
 return b[0]*a[2]-a[0]*b[2],b[1]*a[2]-a[1]*b[2]
def half(v):return 0 if v[1]>0 or (v[1]==0 and v[0]>0) else 1
def polarcmp(a,b):
 h,k=half(a),half(b)
 if h!=k:return -1 if h<k else 1
 c=a[0]*b[1]-a[1]*b[0]
 return -1 if c>0 else 1 if c<0 else 0
def graph(P):
 n=len(P);ch={(i,j):{P[i],P[j]} for i,j in combinations(range(n),2)}
 crossinfo={}
 for i,j,k,l in combinations(range(n),4):
  q=meet(line(P[i],P[k]),line(P[j],P[l]))
  crossinfo.setdefault(q,[]).append((i,j,k,l))
  ch[i,k].add(q);ch[j,l].add(q)
 G=defaultdict(set)
 for (i,j),S in ch.items():
  axis=0 if P[i][0]*P[j][2]!=P[j][0]*P[i][2] else 1
  path=sorted(S,key=lambda q:F(q[axis],q[2]))
  for a,b in zip(path,path[1:]):G[a].add(b);G[b].add(a)
 order={p:sorted(S,key=cmp_to_key(lambda a,b:polarcmp(direction(p,a),direction(p,b)))) for p,S in G.items()}
 seen=set();faces=[];outside=0
 for p,S in order.items():
  for q in S:
   if (p,q) in seen:continue
   a,b=p,q;C=[]
   while (a,b) not in seen:
    seen.add((a,b));C.append(a)
    N=order[b];r=N[(N.index(a)-1)%len(N)]
    a,b=b,r
   assert (a,b)==(p,q)
   if det(C[0],C[1],C[2])>0:
    assert all(det(C[i-1],C[i],C[(i+1)%len(C)])>0 for i in range(len(C)))
    faces.append(C)
   else:outside+=1
 assert outside==1
 return G,order,faces,crossinfo
def mass(Z,C):
 return sum((w for Q,w in Z if all(det(a,b,Q)>0 for a,b in zip(C,C[1:]+C[:1]))),F(0))
def edge(i,j,n):return (i-j)%n in (1,n-1)

from math import lcm

from math import lcm
from functools import lru_cache
from itertools import combinations_with_replacement
from random import Random
from collections import Counter
rng=Random(971521)
def center(C):
 x=sum((F(p[0],p[2]) for p in C),F(0))/len(C)
 y=sum((F(p[1],p[2]) for p in C),F(0))/len(C)
 d=lcm(x.denominator,y.denominator);return norm(int(x*d),int(y*d),d)
def inside(T,q):return all(det(a,b,q)>0 for a,b in zip(T,T[1:]+T[:1]))
def bank(P,ks):
 n=len(P);assert all(det(*T)>0 for T in combinations(P,3))
 _,_,C,X=graph(P);Q=[center(c) for c in C]
 core=[i for i,q in enumerate(Q) if all(det(P[i-1],P[(i+1)%n],q)>0 for i in range(n))]
 peripheral=[i for i in range(len(Q)) if i not in core]
 A=[(i,j) for i in range(n) for j in range(n) if i not in (j,(j+1)%n)]
 ix={p:j for j,p in enumerate(A)}
 RT=[[P[r] for r in sorted((i,j,(j+1)%n))] for i,j in A]
 sig=[tuple(h for h,T in enumerate(RT) if inside(T,q)) for q in Q]
 assert len(set(sig))==len(Q) and all(len(S)==n for S in sig)
 T=[list(t) for t in combinations(P,3)]
 S=[[h for h,t in enumerate(T) if inside(t,q)] for q in Q]
 # Literal independent physical peripheral count: choose a fan label and
 # enumerate the multiset of every row covering that label, then delete.
 occ=[[] for p in A]
 for i in peripheral:
  for h in sig[i]:occ[h].append(i)
 def countphysical(k,qs):
  b=[k]*len(A)
  for i in qs:
   for h in sig[i]:b[h]-=1
  if min(b)<0:return 0,0
  @lru_cache(None)
  def go(b):
   if not any(b):return 1
   B=None;option=0
   for h,x in enumerate(b):
    if not x:continue
    L=[r for r in occ[h] if all(b[j]>0 for j in sig[r])]
    if not L:return 0
    if B is None or len(L)<len(B):B=L;option=x
   total=0
   for L in combinations_with_replacement(B,option):
    c=list(b)
    for r in L:
     for j in sig[r]:c[j]-=1
    if min(c)>=0:total+=go(tuple(c))
   return total
  z=go(tuple(b));return z,go.cache_info().misses
 # Difference network independently builds h using chord determinants.
 V=list(combinations(range(n),2));iv={p:j for j,p in enumerate(V)};N=len(V)
 def difference(k,qs):
  h={(i,j):sum(det(P[i],P[j],Q[r])<0 for r in qs) for i,j in V}
  def term(i,j):
   return (iv[i,j],0) if i<j else (iv[j,i],k+h[j,i])
  E=[]
  for i in range(n):
   J=[(i+l)%n for l in range(1,n)]
   for j,l in zip(J,J[1:]):
    u,a=term(i,j);v,b=term(i,l);E.append((u,v,a-b))
   u,a=term(i,J[-1]);v,b=term(i,J[-2]);E.append((u,v,a-b))
  # Direct bound propagation independent of physical counting.
  def close(L,U):
   while True:
    changed=False
    for u,v,w in E:
     if L[v]<L[u]+w:L[v]=L[u]+w;changed=True
     if U[u]>U[v]-w:U[u]=U[v]-w;changed=True
     if L[v]>U[v] or L[u]>U[u]:return False
    if not changed:return True
  Z=[0]*N;U=[n*k]*N;U[iv[0,1]]=0
  nodes=0
  def go(L,U):
   nonlocal nodes
   nodes+=1
   if not close(L,U):return 0
   if L==U:return 1
   i=min((j for j in range(N) if L[j]!=U[j]),key=lambda j:U[j]-L[j])
   total=0
   for v in range(L[i],U[i]+1):
    a=L[:];b=U[:];a[i]=b[i]=v;total+=go(a,b)
   return total
  z=go(Z,U)
  return z,nodes
 out={};explicit=[];cycle=[]
 for k in ks:
  # Cover all 0,1,2 core multisets where manageable. Include sampled 3
  # and high multiplicity prescriptions, not just feasible witnesses.
  queries=[()]
  queries+= [(i,) for i in core]
  if len(core)<=60:
   queries += list(combinations_with_replacement(core,2))
  else:queries += [tuple(sorted(rng.choices(core,k=2))) for r in range(160)]
  if core:
   for length in range(3,min(6,k*(n-2))+1):
    queries += [tuple(sorted(rng.choices(core,k=length))) for r in range(45)]
  if n==12:
   W=[Q.index(sorted(Q)[i]) for i in [409,414,424,433,539,540,542,543,545,549]]
   J=sorted(r for r in W if r in core);assert len(J)==4
   queries += [S for l in range(2,5) for S in combinations(J,l)]
   assert countphysical(k,tuple(J))[0]>0 and difference(k,tuple(J))[0]>0
   assert all(sum(inside(t,Q[r]) for r in W)==1 for t in T)
   E=[(4,0,2),(2,4,8),(8,2,6),(6,8,11),(6,11,0),(0,6,10),(10,0,4),(4,10,11),(4,11,0)]
   assert all(0<(j-i)%n<(l-i)%n<n for i,j,l in E)
   assert all(set((i,l))==set((u,v)) for (i,j,l),(u,v,w) in zip(E,E[1:]+E[:1]))
   def ww(i,j,l,qs,k):
    def off(a,b):return 0 if a<b else k+sum(det(P[b],P[a],sorted(Q)[r])<0 for r in qs)
    return off(i,j)-off(i,l)
   cc=[sum(ww(*e,[r],0) for e in E) for r in [409,414,424,433]];base=sum(ww(*e,[],1) for e in E)
   assert base==-2 and cc==[-1,1,1,1]
   cycle={'inequalities':E,'base_k':base,'cell_ids':[409,414,424,433],'coefficients':cc,'triple_positive_weight':base+sum(cc[1:]),'quad_weight':base+sum(cc)}
   explicit=[{'sorted_cell_ids':[sorted(Q).index(Q[i]) for i in R],'completions':countphysical(k,R)[0]} for l in range(1,5) for R in combinations(J,l)]
  queries=list(dict.fromkeys(queries))
  z=Counter()
  for qs in queries:
   a,nn=countphysical(k,qs);b,nd=difference(k,qs)
   assert a==b,(n,k,qs,a,b)
   z['queries']+=1;z['positive']+=int(a>0)
   z['physical_states']+=nn;z['difference_nodes']+=nd
   z['completion_count_sum']+=a;z['max_completion_count']=max(z['max_completion_count'],a)
   if len(qs)==0:z['peripheral_only']=a
   if len(qs)>=2:z['multiple_core_positive']+=int(a>0)
   if a>0:z['largest_positive_core_count']=max(z['largest_positive_core_count'],len(qs))
   if n==12 and a>0 and len(qs)>=2:z['explicit_multi_core_'+str(len(qs))+'_completions']+=a
  out[k]=dict(z)
 return {'n':n,'cells':len(Q),'core_cells':len(core),'max_cross_multiplicity':max(map(len,X.values()),default=0),'k':out,**({'explicit_subsets':explicit,'dependency_cycle':cycle} if explicit else {})}
D=json.loads(Path(__file__).with_name("certificate.json").read_text())
out=[bank([(*p,1) for p in a],ks) for a,ks in D['stocks']]
for n in range(4,9):
 for b in range(2):
  xs=sorted(rng.sample(range(1,10000),n));out.append(bank([(x,x*x,1) for x in xs],[1,2] if n<=7 else [1]))
print(json.dumps({'stocks':len(out),'banks':out,'totals':{key:sum(z.get(key,0) for v in out for z in v['k'].values()) for key in ['queries','positive','multiple_core_positive','physical_states','difference_nodes','completion_count_sum','peripheral_only']},'largest_positive_core_count':max(z.get('largest_positive_core_count',0) for v in out for z in v['k'].values()),'largest_completion_count':max(z.get('max_completion_count',0) for v in out for z in v['k'].values())},sort_keys=True))
