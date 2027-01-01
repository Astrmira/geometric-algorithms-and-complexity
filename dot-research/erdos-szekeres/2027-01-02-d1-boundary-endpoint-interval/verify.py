#!/usr/bin/env python3
import itertools,random,math,json
rng=random.Random(117821)
def F(a,b):
 if not a or not b:return [(0,0)]
 L=F(a-1,b);R=F(a,b-1)
 dx=L[-1][0]+1;X=dx+R[-1][0]+1
 dy=L[-1][1]+X*(max(L[-1][1],R[-1][1])+1)+1
 return L+[(x+dx,y+dy) for x,y in R]
def check(P,W,a,b,t):
 P=sorted(P);W=P.index(W);n=len(P);assert len(set(x for x,y in P))==len(set(y for x,y in P))==n
 if not all(P[i][1]<P[i+1][1] for i in range(n-1)):return False
 def o(i,j,k):
  p,q,r=P[i],P[j],P[k];return (q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0])
 if any(o(*z)==0 for z in itertools.combinations(range(n),3)):return False
 U={};C={};D=[set() for _ in P]
 for i in range(n-2,-1,-1):
  for j in range(i+1,n):
   u=U[i,j]=max([1]+[U[j,k]+1 for k in range(j+1,n) if o(i,j,k)>0])
   c=C[i,j]=max([1]+[C[j,k]+1 for k in range(j+1,n) if o(i,j,k)<0])
   if u>a or c>(b if i==W else b-1):return False
   D[i].update(itertools.product(range(1,u+1),range(1,c+1)))
 inv={frozenset(D[i]):i for i in range(n) if i!=W}
 assert len(inv)==n-1==math.comb(a+b-1,a)
 H=[max([u for u,c in D[W] if c==z]+[0]) for z in range(1,b+1)]
 assert H[-1]>=1 and all(H[i]>=H[i+1] for i in range(b-1))
 def longest(j):
  V={};assert W<j
  for k in range(W+1,j+1):
   V[W,k]=1
   for i in range(W+1,k):V[i,k]=max([0]+[V[h,i]+1 for h in range(W,i) if V.get((h,i),0) and o(h,i,k)<0])
  return max(V[i,j] for i in range(W,j))
 for widths in itertools.product(*(range(H[i+1]-1,H[i]) for i in range(b-1))):
  E=frozenset((u,c) for c,d in enumerate(widths,1) for u in range(1,d+1));j=inv[E]
  assert longest(j)==b;t['endpoints']+=1
 if W==0:
  E=frozenset(itertools.product(range(1,a),range(1,b)));assert longest(inv[E])==b;t['leftmost']+=1
 else:t['nonleftmost']+=1
 t['stocks']+=1;t['points']+=n;t['shapes'].add((a,b,tuple(H)))
 return True
T={'stocks':0,'points':0,'endpoints':0,'leftmost':0,'nonleftmost':0,'shapes':set()}
for a in range(1,5):
 for b in range(1,5):
  S=[(x*101,y*101) for x,y in F(a,b-1)]
  v=S[-1][1]+1
  W=(-10,-(S[-1][0]+11)*10*v)
  assert check(S+[W],W,a,b,T)
  for z in range(200):
   i=rng.randrange(len(S)+1)
   if i==0:x=S[0][0]-rng.randrange(1,100000);y=S[0][1]-rng.randrange(1,10000000)
   elif i==len(S):x=S[-1][0]+rng.randrange(1,100000);y=S[-1][1]+rng.randrange(1,10000000)
   else:
    x=rng.randrange(S[i-1][0]+1,S[i][0]);y=rng.randrange(S[i-1][1]+1,S[i][1])
   W=(x,y);check(S+[W],W,a,b,T)
T['shapes']=len(T['shapes']);print(json.dumps(T,sort_keys=True))
