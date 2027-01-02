from random import Random
from itertools import combinations, combinations_with_replacement
from fractions import Fraction
from functools import lru_cache
import json
def orient(a,b,c):return (b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])
def out(P,a,b):
 n=len(P);U=[[0]*n for _ in P];V=[[0]*n for _ in P]
 for i in reversed(range(n)):
  for j in range(i+1,n):
   u=v=1
   for k in range(j+1,n):
    o=orient(P[i],P[j],P[k])
    if not o:return None
    if o>0:u=max(u,U[j][k]+1)
    else:v=max(v,V[j][k]+1)
   U[i][j]=u;V[i][j]=v
 D=[]
 for i in range(n):
  d=[0]*b
  for j in range(i+1,n):
   for k in range(V[i][j]):d[k]=max(d[k],U[i][j])
  D.append(tuple(d))
 return D,U,V
def rank(P,kind=0):
 n=len(P);U=[[0]*n for _ in P];V=[[0]*n for _ in P]
 def edge(i,j):return kind==0 or ((P[j][1]>P[i][1]) if kind==1 else (P[j][1]<P[i][1]))
 for s in range(n):
  a=[[0]*n for _ in P];b=[[0]*n for _ in P]
  for j in range(s+1,n):
   if edge(s,j):a[s][j]=b[s][j]=U[s][j]=V[s][j]=1
  for i in range(s+1,n):
   for j in range(i+1,n):
    if not edge(i,j):continue
    for k in range(s,i):
     o=orient(P[k],P[i],P[j])
     if not o:return None
     if o>0 and a[k][i]:a[i][j]=max(a[i][j],a[k][i]+1)
     if o<0 and b[k][i]:b[i][j]=max(b[i][j],b[k][i]+1)
    U[s][j]=max(U[s][j],a[i][j]);V[s][j]=max(V[s][j],b[i][j])
 return U,V
def maxr(M):return max(map(max,M))
def lowjoin(L,R):
 D=max(x for x,y in L)-min(x for x,y in R)+1
 M=max(y for x,y in L)-min(y for x,y in R)+1
 internal=[Fraction(b[1]-a[1],b[0]-a[0]) for P in (L,R) for a,b in combinations(P,2) if b[1]>a[1]]
 bound=min(internal) if internal else None
 while True:
  T=[(x+D,y+M) for x,y in R]
  if bound is None or max(Fraction(b[1]-a[1],b[0]-a[0]) for a in L for b in T)<bound:return L+T
  D*=2
@lru_cache(None)
def full(p,q):
 if not p or not q:return [(0,0)]
 return lowjoin(full(p,q-1),full(p-1,q))

from math import comb
def highjoin(L,R):
 D=max(x for x,y in L)-min(x for x,y in R)+1
 M=max(y for x,y in L)-min(y for x,y in R)+1
 internal=[Fraction(b[1]-a[1],b[0]-a[0]) for P in (L,R) for a,b in combinations(P,2)]
 bound=max(internal) if internal else None
 while True:
  T=[(x+D,y+M) for x,y in R]
  if bound is None or min(Fraction(b[1]-a[1],b[0]-a[0]) for a in L for b in T)>bound:return L+T
  M*=2

def B_out(P,a,b):
 n=len(P);U=[[0]*n for _ in P];V=[[0]*n for _ in P]
 for i in reversed(range(n)):
  for j in range(i+1,n):
   if P[i][1]>=P[j][1]:continue
   U[i][j]=V[i][j]=1
   for k in range(j+1,n):
    if not U[j][k]:continue
    z=orient(P[i],P[j],P[k]);assert z
    if z>0:U[i][j]=max(U[i][j],U[j][k]+1)
    else:V[i][j]=max(V[i][j],V[j][k]+1)
 D=[]
 for i in range(n):
  row=[0]*b
  for j in range(i+1,n):
   assert U[i][j]<=a and V[i][j]<=b
   for k in range(V[i][j]):row[k]=max(row[k],U[i][j])
  D.append(tuple(row))
 return D,U,V
def trans(D,w):return tuple(sum(r>i for r in D) for i in range(w))
def convex(P):
 H=sorted(P);L=[];R=[]
 for p in H:
  while len(L)>=2 and orient(L[-2],L[-1],p)<=0:L.pop()
  L.append(p)
 for p in reversed(H):
  while len(R)>=2 and orient(R[-2],R[-1],p)<=0:R.pop()
  R.append(p)
 return len(L)+len(R)-2

def types(a,b):
 return [tuple(reversed(x)) for x in combinations_with_replacement(range(a+1),b)]
def word(D,p):
 t=0;s=''
 for r in reversed(D):s+='H'*(r-t)+'V';t=r
 return s+'H'*(p-t)
stats={'abstract_dimensions':0,'abstract_row_incidences':0,'abstract_column_incidences':0,'physical_stocks':0,'points':0,'repeat_classes':0,'canonical_witnesses':0,'row_skips':0,'column_skips':0,'last_row_C':0,'truncated_last_column':0,'nonchain_sharp':0,'complete_boundary':0,'convex_vertices':0}
for a in range(1,7):
 for b in range(1,7):
  T=types(a,b);I=[x for x in T if x[0]<a and x[-1]==0]
  R={x:[] for x in T if x[0]==a and x[-1]==0}
  C={x:[] for x in T if x[0]<a and x[-1]>0}
  W={}
  for E in I:
   X=(a,)+tuple(x+1 for x in E[:-1]);assert X not in W;W[X]=E
   for j in range(1,b):R[X[:j]+E[j:]].append(E)
   XT,ET=trans(X,a),trans(E,a)
   for j in range(1,a):C[trans(XT[:j]+ET[j:],b)].append(E)
  for M,k in [(R,a),(C,b)]:
   for A,L in M.items():
    assert len(L)==len(set(L))==k
    w=word(A,a);frag=w[1:-1]
    assert w[0]==w[-1]
    flips={frag[:j]+('V' if c=='H' else 'H')+frag[j+1:] for j,c in enumerate(frag) if c!=w[0]}
    assert flips=={word(E[:-1],a-1) for E in L}
    L=sorted(L)
    assert all(all(x<=y for x,y in zip(E,F)) for E,F in zip(L,L[1:]))
  stats['abstract_dimensions']+=1;stats['abstract_row_incidences']+=sum(map(len,R.values()));stats['abstract_column_incidences']+=sum(map(len,C.values()))
def eval(P,sharp=False):
 n=len(P)
 if len(set(x for x,y in P))<n or len(set(y for x,y in P))<n or any(not orient(*T) for T in combinations(P,3)):return False
 C0=rank(P,-1)
 if C0 is None or maxr(C0[0])>1:return False
 R=rank(P);Y=rank(sorted((-y,x) for x,y in P))
 if R is None or Y is None:return False
 U,V=R;a,b=maxr(U),maxr(Y[0])
 if a<1 or b<1:return False
 H=max(U[i][j]+V[i][j] for i,j in combinations(range(n),2));K=max(a+b,H);c=K-a-b
 s=max(0,maxr(V)-b)
 D,_,_=B_out(P,a,b);G={}
 for i,d in enumerate(D):G.setdefault(d,[]).append(i)
 N,I=comb(a+b,a),comb(a+b-2,a-1)
 T=set(types(a,b));M=T-set(G)
 dI=sum(x[0]<a and not x[-1] for x in M);dR=sum(x[0]==a and not x[-1] for x in M)
 dC=sum(x[0]<a and x[-1]>0 for x in M);dW=sum(x[0]==a and x[-1]>0 for x in M)
 assert len(M)==dI+dR+dC+dW
 stats['physical_stocks']+=1;stats['points']+=n;stats['complete_boundary']+=int(not(dR+dC+dW))
 for E,J in G.items():
  m=len(J)
  if m<2:continue
  stats['repeat_classes']+=1
  assert E[0]<a and E[-1]==0
  assert all(P[i][1]>P[j][1] for i,j in combinations(J,2))
  assert all(orient(P[i],P[j],P[k])<0 for i,j,k in combinations(J,3))
  W=(a,)+tuple(x+1 for x in E[:-1])
  if W not in G:
   assert m-1<=min(K-1,b+s)
   continue
  WT,ET=trans(W,a),trans(E,a)
  L=[W[:j]+E[j:] for j in range(b,0,-1)]
  Q=[trans(WT[:j]+ET[j:],b) for j in range(a,0,-1)]
  A=[G[d][0] for d in L if d in G];B=[G[d][0] for d in Q if d in G]
  kr,kc=b-len(A),a-len(B)
  p,q=J[0],J[-1]
  assert A[-1]<p
  stats['last_row_C']+=int(P[A[-1]][1]>P[p][1])
  Cap=A+J;Cup=B+[q]
  if B[-1]>q:
   assert P[q][1]>P[B[-1]][1] and len(B)>1
   Cap.append(B[-1]);Cup=B
   stats['truncated_last_column']+=1
  else:assert P[B[-1]][1]<P[q][1]
  assert Cap==sorted(Cap) and Cup==sorted(Cup)
  assert Cap[0]==Cup[0] and Cap[-1]==Cup[-1]
  assert all(orient(P[i],P[j],P[k])<0 for i,j,k in zip(Cap,Cap[1:],Cap[2:]))
  assert all(orient(P[i],P[j],P[k])>0 for i,j,k in zip(Cup,Cup[1:],Cup[2:]))
  F=set(Cap)|set(Cup)
  assert len(F)==a+b+m-1-kr-kc and convex([P[j] for j in F])==len(F)
  assert m-1<=c+kr+kc and m-1<=s+kr
  stats['canonical_witnesses']+=1;stats['row_skips']+=kr;stats['column_skips']+=kc
  stats['convex_vertices']+=len(F)
 assert n<=N-len(M)+c*(I-dI)+a*dR+b*dC+(K-1-c)*dW
 al=min(c,s);m=min(K-1,b+s)
 assert n<=N-len(M)+al*(I-dI)+a*dR+(b if c<s else 0)*dC+(m-al)*dW
 if sharp:
  assert a==b==2 and n==N+c*I and len(G)==N and H==4+c and maxr(V)==2+c
  # Independent LIS: no full B-only chain.
  Z=[]
  for i in range(n):Z.append(1+max([0]+[Z[j] for j in range(i) if P[j][1]<P[i][1]]))
  assert max(Z)<N
  stats['nonchain_sharp']+=1
 return True
# This actual truncated-column branch and its transpose supply both rare final C cases.
P=[(113,199),(1783,853),(2908,3461),(6811,2727),(7005,2108),(8433,4138),(9236,6789),(9281,4894),(9412,7615)]
assert eval(P) and eval(sorted((y,x) for x,y in P))
assert stats['last_row_C'] and stats['truncated_last_column']
P=[(341,239),(5384,2352),(7365,8753),(8591,3399),(9416,8827),(9970,9076)]
for c in range(9):
 M=1000*(max(abs(v) for p in P for v in p)+1)*(c+1)**4
 Q=[(M*x+j,M*y-j*j) for i,(x,y) in enumerate(P) for j in range(1+(c if i>=4 else 0))]
 assert eval(Q,True)
rng=Random(915731)
for z in range(2600):
 n=rng.randrange(5,14);X=sorted(rng.sample(range(100000),n));Y=sorted(rng.sample(range(100000),n))
 for _ in range(rng.randrange(1,8)):
  j=rng.randrange(n-1);Y[j],Y[j+1]=Y[j+1],Y[j]
 eval(list(zip(X,Y)))
def rf(a,b):
 if not a or not b:return [(0,0)]
 return highjoin(rf(a-1,b),rf(a,b-1)) if rng.randrange(2) else lowjoin(rf(a,b-1),rf(a-1,b))
for a,b in [(2,2),(2,3),(3,2),(3,3),(2,4),(4,2)]:
 for j in range(6):
  P=rf(a,b);D,_,_=B_out(P,a,b);c=rng.randrange(1,4)
  M=1000*(max(abs(v) for p in P for v in p)+1)*(c+1)**4
  Q=[(M*x+j,M*y-j*j) for i,(x,y) in enumerate(P) for j in range(1+(c if D[i][0]<a and D[i][-1]==0 else 0))]
  for r in range(15):
   Z=[p for p in Q if rng.randrange(7)]
   if len(Z)>2:eval(Z)
print(json.dumps(stats,sort_keys=True,separators=(',',':')))
