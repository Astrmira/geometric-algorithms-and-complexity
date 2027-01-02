from itertools import combinations,combinations_with_replacement,product
from fractions import Fraction
from functools import lru_cache
from math import comb
from collections import Counter
import json
def orient(a,b,c):return (b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])
def ranks(P,p,q):
 n=len(P);U=[[0]*n for _ in P];C=[[0]*n for _ in P]
 for i in reversed(range(n)):
  for j in range(i+1,n):
   u=c=1
   for k in range(j+1,n):
    z=orient(P[i],P[j],P[k]);assert z
    if z>0:u=max(u,U[j][k]+1)
    else:c=max(c,C[j][k]+1)
   U[i][j]=u;C[i][j]=c
 assert max(map(max,U))<=p and max(map(max,C))<=q
 D=[]
 for i in range(n):
  D.append(tuple(max([U[i][j] for j in range(i+1,n) if C[i][j]>=v]+[0]) for v in range(1,q+1)))
 return D,max(map(max,U)),max(map(max,C))
def dual(T,p):return tuple(p-r for r in reversed(T))
def ri(P,p,q):
 D,u,c=ranks(P,p,q)
 I,uu,cc=ranks([(-x,y) for x,y in reversed(P)],p,q)
 assert (u,c)==(uu,cc)
 I=list(reversed(I));assert all(a==dual(b,p) for a,b in zip(D,I))
 return D,I,u,c
def join(L,R,high):
 D=max(x for x,y in L)-min(x for x,y in R)+1
 S=max(abs(y) for x,y in L+R)*2+1
 sgn=1 if high else -1
 K=[Fraction(b[1]-a[1],b[0]-a[0]) for O in (L,R) for a,b in combinations(O,2)]
 while True:
  T=[(x+D,y+sgn*S) for x,y in R]
  cross=[Fraction(b[1]-a[1],b[0]-a[0]) for a in L for b in T]
  if not K or (min(cross)>max(K) if high else max(cross)<min(K)):return L+T
  S*=2
@lru_cache(None)
def full(p,q):
 if not p or not q:return [(0,0)]
 return join(full(p-1,q),full(p,q-1),True)
def ideals(p,q):return [tuple(reversed(r)) for r in combinations_with_replacement(range(p+1),q)]
def word(D,p):
 h=0;w=''
 for r in reversed(D):w+='H'*(r-h)+'V';h=r
 return w+'H'*(p-h)
P=[(0,0),(1,1),(2,15),(3,14),(4,-28),(5,1),(6,26),(7,11),(8,0)]
D,I,p,q=ri(P,2,3)
assert (p,q)==(2,3)
assert D==[(2,2,2),(2,2,1),(2,2,0),(2,1,0),(1,1,1),(1,1,0),(2,0,0),(1,0,0),(0,0,0)]
assert I==[(0,0,0),(1,0,0),(2,0,0),(2,1,0),(1,1,1),(2,1,1),(2,2,0),(2,2,1),(2,2,2)]
assert set(ideals(2,3))-set(D)=={(2,1,1)}
stats=Counter()
def extend(P,p,q,A,z):
 oldp,oldq=p,q
 if z=='HL':p+=1;L=P;R=full(p,q-1);h=True;B=tuple(r+1 for r in A)
 elif z=='HR':q+=1;L=full(p-1,q);R=P;h=True;B=A+(0,)
 elif z=='LL':q+=1;L=P;R=full(p-1,q);h=False;B=(p,)+A
 else:p+=1;L=full(p,q-1);R=P;h=False;B=A
 if h:
  DL,IL,_,_=ri(L,p-1,q);DR,IR,_,_=ri(R,p,q-1)
  DD=[tuple(r+1 for r in t) for t in DL]+[t+(0,) for t in DR]
  II=IL+[(p,)+t for t in IR]
 else:
  DL,IL,_,_=ri(L,p,q-1);DR,IR,_,_=ri(R,p-1,q)
  DD=[(p,)+t for t in DL]+DR
  II=[t+(0,) for t in IL]+[tuple(r+1 for r in t) for t in IR]
 Q=join(L,R,h);D,I,u,c=ri(Q,p,q)
 assert (u,c)==(p,q) and D==DD and I==II
 assert len(Q)==comb(p+q,p)-1 and set(ideals(p,q))-set(D)=={B}
 w=word(A,oldp);W=word(B,p)
 assert W=={'HL':'H'+w,'HR':'V'+w,'LL':w+'V','LR':w+'H'}[z]
 stats['joins']+=1;stats[z]+=1;stats['labels']+=len(Q);stats['triples']+=comb(len(Q),3)
 return Q,p,q,B
def rec(P,p,q,A,d):
 if not d:return
 for z in ('HL','HR','LL','LR'):
  Q,u,c,B=extend(P,p,q,A,z);rec(Q,u,c,B,d-1)

def capend(P):
 n=len(P);M=[[0]*n for _ in P]
 for s in range(n-1):
  V=[[0]*n for _ in P]
  for j in range(s+1,n):
   V[s][j]=1
   for i in range(s+1,j):
    for k in range(s,i):
     if V[k][i] and orient(P[k],P[i],P[j])<0:V[i][j]=max(V[i][j],V[k][i]+1)
   M[s][j]=max(V[i][j] for i in range(s,j))
 return M
def match(G):
 M={}
 def dfs(i,U):
  for j in G[i]:
   if j in U:continue
   U.add(j)
   if j not in M or dfs(M[j],U):M[j]=i;return True
  return False
 return sum(dfs(i,set()) for i in G)
def audit(P,p,q,A):
 D,I,_,_=ri(P,p,q);M=capend(P)
 S=[i for i,d in enumerate(D) if d[-1]>0];T=[i for i,d in enumerate(D) if d[0]<p]
 G={i:[j for j in T if M[i][j]==q] for i in S}
 c=match(G)
 if c<min(len(S),len(T)):
  print('DEFICIENT saturation',p,q,A,len(S),len(T),c,'P',P,flush=True);raise SystemExit
 stats['satMatch']+=1
def go(P,p,q,A,d):
 audit(P,p,q,A)
 if d:
  for z in ('HL','HR','LL','LR'):
   Q,u,c,B=extend(P,p,q,A,z)
   # exact independent maximum-cap matching recurrence
   if z=='HL':L=P;R=full(u,c-1);high=True
   elif z=='HR':L=full(u-1,c);R=P;high=True
   elif z=='LL':L=P;R=full(u-1,c);high=False
   else:L=full(u,c-1);R=P;high=False
   def graph(P,p,q):
    D,I,_,_=ri(P,p,q);M=capend(P)
    S=[i for i,d in enumerate(D) if d[-1]>0];T=[i for i,d in enumerate(D) if d[0]<p]
    return len(S),len(T),match({i:[j for j in T if M[i][j]==q] for i in S})
   a,b0,m=graph(L,u-1,c) if high else graph(L,u,c-1)
   e,f,n=graph(R,u,c-1) if high else graph(R,u-1,c)
   _,_,v=graph(Q,u,c)
   assert v==(min(len(L),f+m) if high else min(len(R),a+n))
   stats['recurrence']+=1
   go(Q,u,c,B,d-1)
go(P,2,3,(2,1,1),3)
print(json.dumps(dict(stats),sort_keys=True,separators=(',',':')))
