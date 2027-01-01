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
 # Independently count via finite row transfer at each deficit vector.
 def rowdp(k,qs):
  W=len(qs);L=2*k+W
  if L>n*k:return 0,0,0
  h={(i,j):sum(det(P[i],P[j],Q[r])<0 for r in qs) for i,j in combinations(range(n),2)}
  patterns=transitions=0
  def deficits(prefix,left):
   if len(prefix)==n:
    if left==0:yield tuple(prefix)
    return
   rem=n-len(prefix)-1
   for a in range(max(0,left-k*rem),min(k,left)+1):
    yield from deficits(prefix+[a],left-a)
  total=0
  for a in deficits([],L):
   patterns+=1;t=[k-x for x in a];B=[0]
   for i in range(1,n):B.append(B[-1]+a[i])
   assert B[-1]==k+W+t[0]
   R=[]
   for i in range(n-1):
    rows=[]
    for v in combinations_with_replacement(range(B[i],B[i]+t[i]+1),n-i-2):
     x=(B[i],)+v
     if i==0 and not (x[-1]==t[0] and x[-2]==x[-1]):continue
     if i==1 and x[-1]!=k:continue
     rows.append(x)
    R.append(rows)
   if any(not X for X in R):continue
   for x0 in R[0]:
    D={x0:1}
    for i in range(1,n-1):
     E={}
     for y in R[i]:
      if y[-1]>x0[i-1]+k+h[0,i]:continue
      z=0
      for x,w in D.items():
       transitions+=1
       if y[0]!=x[1]:continue # canonical last sector of vertex i+1
       if all(y[j-i-1]>=x[j-i]+h[i-1,j]-h[i,j] for j in range(i+1,n)):
        z+=w
      if z:E[y]=z
     D=E
     if not D:break
    total+=sum(D.values())
  return total,patterns,transitions
 # Direct row transfer, absorbing deficit sequence into adjacent row states.
 def direct(k,qs):
  W=len(qs)
  if W>k*(n-2):return 0,0,0
  h={(i,j):sum(det(P[i],P[j],Q[r])<0 for r in qs) for i,j in combinations(range(n),2)}
  R=[]
  for i in range(n-1):
   rows=defaultdict(list)
   for B in ([0] if i==0 else range((n-1)*k+1)):
    for v in combinations_with_replacement(range(B,B+k+1),n-i-2):
     x=(B,)+v
     if i==0 and x[-2]!=x[-1]:continue
     if i==1 and x[-1]!=k:continue
     rows[B].append(x)
   R.append(rows)
  total=0;transitions=0;states=sum(len(X) for rows in R for X in rows.values())
  for x0 in R[0][0]:
   final=x0[-1]+k+W
   D={x0:1}
   for i in range(1,n-1):
    E=defaultdict(int)
    for x,w in D.items():
     # Canonical equality sets first of y to second of x.
     for y in R[i].get(x[1],[]):
      transitions+=1
      if not (0<=y[0]-x[0]<=k and y[-1]<=x[0]+k):continue
      if y[-1]>x0[i-1]+k+h[0,i]:continue
      if all(y[j-i-1]>=x[j-i]+h[i-1,j]-h[i,j] for j in range(i+1,n)):
       E[y]+=w
    D=E
    if not D:break
   total+=sum(w for y,w in D.items() if 0<=final-y[0]<=k)
  return total,states,transitions
 out={};explicit=[]
 for k in ks:
  if n<=7 and k==1:
   queries=[()]+[(i,) for i in core]+list(combinations_with_replacement(core,2))
  elif n<=5:
   queries=[()]+[(i,)*w for i in core for w in range(1,min(5,k*(n-2))+1)]
  else:
   queries=[()]
   if core:
    for length in range(1,min(k*(n-2),4)+1):
     queries += [tuple(sorted(rng.choices(core,k=length))) for r in range(12)]
  if n==12:
   W=[Q.index(sorted(Q)[i]) for i in [409,414,424,433,539,540,542,543,545,549]]
   J=sorted(r for r in W if r in core);assert len(J)==4
   queries += [S for l in range(1,5) for S in combinations(J,l)]
   assert countphysical(k,tuple(J))[0]>0 and rowdp(k,tuple(J))[0]>0
   explicit=[{'sorted_cell_ids':[sorted(Q).index(Q[i]) for i in R],'completions':countphysical(k,R)[0]} for l in range(1,5) for R in combinations(J,l)]
  queries=list(dict.fromkeys(queries))
  z=Counter();hist=Counter()
  for qs in queries:
   a,nn=countphysical(k,qs);b,nd,nt=rowdp(k,qs)
   c,ns,nt2=direct(k,qs)
   assert a==b==c,(n,k,qs,a,b,c)
   z['direct_row_states']+=ns;z['direct_transition_tests']+=nt2
   z['queries']+=1;z['positive']+=int(a>0)
   z['physical_states']+=nn;z['deficit_patterns']+=nd;z['row_transition_tests']+=nt
   z['completion_count_sum']+=a;z['max_completion_count']=max(z['max_completion_count'],a)
   if len(qs)==0:z['peripheral_only']=a
   if len(qs)>=2:z['multiple_core_positive']+=int(a>0)
   hist[len(qs)]+=a
  out[k]={**dict(z),'counts_by_prescribed_size':dict(hist)}
 return {'n':n,'cells':len(Q),'core_cells':len(core),'k':out,**({'explicit_subsets':explicit} if explicit else {})}
D=json.loads(Path(__file__).with_name("certificate.json").read_text())
out=[bank([(*p,1) for p in a],ks) for a,ks in D['stocks']]
for n in range(4,9):
 for b in range(2):
  xs=sorted(rng.sample(range(1,10000),n));out.append(bank([(x,x*x,1) for x in xs],[1,2] if n<=7 else [1]))
print(json.dumps({'stocks':len(out),'banks':out,'totals':{key:sum(z.get(key,0) for v in out for z in v['k'].values()) for key in ['queries','positive','multiple_core_positive','physical_states','deficit_patterns','row_transition_tests','direct_row_states','direct_transition_tests','completion_count_sum']}},sort_keys=True))
