from itertools import combinations
from fractions import Fraction
from random import Random
import json
def orient(a,b,c):return (b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])
def rank(P):
 n=len(P);U=[[0]*n for _ in P];C=[[0]*n for _ in P]
 for i in reversed(range(n)):
  for j in range(i+1,n):
   u=c=1
   for k in range(j+1,n):
    o=orient(P[i],P[j],P[k]);assert o
    if o>0:u=max(u,U[j][k]+1)
    else:c=max(c,C[j][k]+1)
   U[i][j]=u;C[i][j]=c
 p=max(map(max,U));q=max(map(max,C));D=[]
 for i in range(n):
  d=[0]*q
  for j in range(i+1,n):
   for k in range(C[i][j]):d[k]=max(d[k],U[i][j])
  D.append(tuple(d))
 return p,q,D,U,C
def join(L,R,high):
 D=max(x for x,y in L)-min(x for x,y in R)+1
 M=max(y for x,y in L)-min(y for x,y in R)+1
 K=[Fraction(b[1]-a[1],b[0]-a[0]) for Z in (L,R) for a,b in combinations(Z,2)]
 bound=(max(K) if high else min(K)) if K else None
 while True:
  T=[(x+D,y+M) for x,y in R]
  Sq=[Fraction(b[1]-a[1],b[0]-a[0]) for a in L for b in T]
  if bound is None or (min(Sq)>bound if high else max(Sq)<bound):return L+T
  if high:M*=2
  else:D*=2
rng=Random(129203)
def full(p,q):
 if not p or not q:return [(0,0)]
 if rng.randrange(2):return join(full(p-1,q),full(p,q-1),1)
 return join(full(p,q-1),full(p-1,q),0)


def ideals(p,q):
 if q==0:yield ();return
 for w in range(p+1):
  for t in ideals(w,q-1):yield (w,)+t
def mu(E,F):
 s=set();n=0
 for a,b in zip(E,F):
  if b-a not in (0,1):return 0
  if b>a:
   if b in s:return 0
   s.add(b);n+=1
 return -1 if n%2 else 1
def matrix_rank(M):
 if not M:return 0
 M=[list(map(Fraction,row)) for row in M];r=0
 for j in range(len(M[0])):
  i=next((i for i in range(r,len(M)) if M[i][j]),None)
  if i is None:continue
  M[r],M[i]=M[i],M[r]
  for k in range(r+1,len(M)):
   if M[k][j]:
    c=M[k][j]/M[r][j]
    M[k]=[a-c*b for a,b in zip(M[k],M[r])]
  r+=1
  if r==len(M):break
 return r
def chi(P):
 n=len(P);m=0
 for i in range(n):
  U=[[0]*n for _ in P];C=[[0]*n for _ in P]
  for j in range(i+1,n):
   U[i][j]=C[i][j]=1
   for k in range(i+1,j):
    for l in range(i,k):
     o=orient(P[l],P[k],P[j])
     if o>0 and U[l][k]:U[k][j]=max(U[k][j],U[l][k]+1)
     if o<0 and C[l][k]:C[k][j]=max(C[k][j],C[l][k]+1)
   m=max(m,max(U[k][j] for k in range(i,j))+max(C[k][j] for k in range(i,j)))
 return m
def examine(P):
 p,q,D,_,_=rank(P)
 if min(p,q)<2 or max(p,q)>5:return None
 S=set(D);J=list(ideals(p,q));R={x for x in J if x[0]==p and x[-1]==0};C={x for x in J if x[0]<p and x[-1]>0}
 H=R-S
 if len(H)!=1 or C-S:return None
 if chi(P)>=p+q:return None
 O=[tuple(x-1 for x in T[1:])+(0,) for T in S if T[0]==p and T[-1]>0]
 I=[E for E in S if E[0]<p and E[-1]==0]
 return {"p":p,"q":q,"H":list(H),"O":O,"I":I,"rank":matrix_rank([[mu(E,F) for F in I] for E in O]),"P":P}
cnt=0;maxrank=0;best=None
for p,q in [(2,3),(3,2),(3,3),(3,4),(4,3)]:
 for a in range(12):
  P0=full(p,q)
  for t in range(1000):
   n=rng.randrange(max(4,len(P0)//3),len(P0))
   P=sorted(rng.sample(P0,n))
   r=examine(P)
   if r is not None:
    cnt+=1
    if r["rank"]>maxrank:maxrank=r["rank"];best=r
    if maxrank>1:break
  if maxrank>1:break
 if maxrank>1:break
print(json.dumps({"count":cnt,"maxrank":maxrank,"best":best},separators=(',',':')))
