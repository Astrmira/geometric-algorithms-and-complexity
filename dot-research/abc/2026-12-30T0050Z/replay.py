from fractions import Fraction as F
from itertools import combinations
from random import Random
from collections import Counter,defaultdict
from math import lcm
import json
C=Counter();rng=Random(774193)
def det(A):
 A=[list(r) for r in A];n=len(A);sg=1;last=1
 for i in range(n-1):
    if not A[i][i]:
        q=next((j for j in range(i+1,n) if A[j][i]),None)
        if q is None:return 0
        A[i],A[q]=A[q],A[i];sg=-sg
    p=A[i][i]
    for j in range(i+1,n):
        for k in range(i+1,n):
            z,r=divmod(A[j][k]*p-A[j][i]*A[i][k],last);assert r==0;A[j][k]=z
        A[j][i]=0
    last=p
 return sg*A[-1][-1]
def integer(P):
 D=[lcm(*(p[i].denominator for p in P)) for i in range(4)]
 return [(1,)+tuple(int(a*b) for a,b in zip(p,D)) for p in P]
def facets(Z):
 n=len(Z);out={}
 for I in combinations(range(n),4):
    A=[Z[i] for i in I];w=[(-1)**j*det([r[:j]+r[j+1:] for r in A]) for j in range(5)]
    if not any(w):continue
    s=0;F0=[]
    for i,r in enumerate(Z):
        v=sum(a*b for a,b in zip(w,r))
        if v:
            t=1 if v>0 else -1
            if s and s!=t:break
            s=t
        else:F0.append(i)
    else:
        assert s;out[tuple(F0)]=(any(w[1:3]),any(w[3:5]))
    C['literal_affine_support_tests']+=1
 return out
def circle(t,r):return (r*(1-t*t)/(1+t*t),r*2*t/(1+t*t))
def forest(A):
 if len({i for i,j in A})<3 or len({j for i,j in A})<3:return False
 p={}
 def root(a):
    if a not in p:p[a]=a
    while p[a]!=a:a=p[a]
    return a
 for i,j in A:
    a,b=root((0,i)),root((1,j))
    if a==b:return False
    p[a]=b
 return True
def graph(S):
 g=[set() for x in S];rows=defaultdict(list);cols=defaultdict(list)
 for k,(i,j) in enumerate(S):rows[i].append((j,k));cols[j].append((i,k))
 for G in [rows,cols]:
    for A in G.values():
       A.sort()
       if len(A)>=2:
          for (_,a),(_,b) in zip(A,A[1:]+A[:1]):
              g[a].add(b);g[b].add(a)
 assert max(map(len,g))<=4
 return g
def color4(G):
 n=len(G);col=[-1]*n
 def dfs(k):
    if k==n:return True
    i=max((j for j in range(n) if col[j]<0),key=lambda j:(len({col[x] for x in G[j] if col[x]>=0}),len(G[j])))
    used={col[j] for j in G[i]}
    for c in range(4):
       if c in used:continue
       col[i]=c
       if dfs(k+1):return True
       col[i]=-1
    return False
 assert dfs(0)
 assert all(col[i]!=col[j] for i,g in enumerate(G) for j in g)
 return max(({i for i in range(n) if col[i]==c} for c in range(4)),key=len)
for trial,(r,c) in enumerate([(4,4),(4,5),(5,5),(5,5),(6,4)]):
 def params(m):
    T=set()
    while len(T)<m:T.add(F(rng.randrange(-200,201),rng.randrange(1,200)))
    return sorted(T)
 U=[circle(t,F(3,5)) for t in params(r)];V=[circle(t,F(4,5)) for t in params(c)]
 Sfull=[(i,j) for i in range(r) for j in range(c)];Zfull=integer([U[i]+V[j] for i,j in Sfull])
 for I in combinations(range(len(Sfull)),5):
    if not forest([Sfull[i] for i in I]):continue
    assert det([Zfull[i] for i in I])!=0;C['all_forest_five_determinants']+=1
 for q in range(7):
    if q==0:S=Sfull
    else:S=sorted(rng.sample(Sfull,rng.randrange(max(7,len(Sfull)//3),len(Sfull))))
    Z=integer([U[i]+V[j] for i,j in S])
    assert any(det([Z[i] for i in I]) for I in combinations(range(len(S)),5))
    Fs=facets(Z);G=graph(S);A=color4(G)
    assert 4*len(A)>=len(S);rich=0
    for f,(au,bv) in Fs.items():
       if len(f)==4:continue
       assert len(f)>=5
       rich+=1;C['rich_facets']+=1
       assert any(j in G[i] for i,j in combinations(f,2)) # neighbor edge
       assert not set(f)<=A
       if au and bv:
           P={S[i] for i in f};rect=False
           for (i,j),(k,l) in combinations(P,2):
               if i!=k and j!=l and (i,l) in P and (k,j) in P:rect=True;break
           assert rect;C['nonzero_both_rich_with_rectangle']+=1
       else:C['one_axis_rich']+=1
    C['actual_subgrids']+=1;C['full_facets']+=len(Fs);C['independent_color_size']+=len(A)
    if rich==len(Fs):C['no_simplex_banks']+=1
 print('family',trial,flush=True)
# Exact nongeneric forest-rich (matching) escape, rationally scaled to S^3.
U=[(F(1),F(0)),(F(0),F(1)),(F(3,5),F(4,5)),(F(-3,5),F(4,5)),(F(-1),F(0))]
V=[(F(-1),F(0)),(F(0),F(1)),(F(-3,5),F(-4,5)),(F(3,5),F(4,5)),(F(1),F(0))]
S=[(i,i) for i in range(5)]+[(4,0)]
P=[tuple([F(3,5)*x for x in U[i]]+[F(4,5)*x for x in V[j]]) for i,j in S]
assert all(sum(x*x for x in p)==1 for p in P)
Z=integer(P);Fs=facets(Z);assert tuple(range(5)) in Fs
G=graph(S);assert all(j not in G[i] for i,j in combinations(range(5),2))
assert all(P[i][0]/F(3,5)+P[i][2]/F(4,5)==0 for i in range(5)) and P[5][0]/F(3,5)+P[5][2]/F(4,5)<0
C['nongeneric_forest_facet_controls']+=1
print(json.dumps(C,indent=2))
