from itertools import combinations
from fractions import Fraction
from random import Random
import heapq,json
def ori(P,a,b,c):return (P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0])
def ranks(P):
 n=len(P);U=[[0]*n for _ in P];C=[[0]*n for _ in P]
 for m in range(1,1<<n):
  I=[i for i in range(n) if m>>i&1];O=[ori(P,a,b,c) for a,b,c in zip(I,I[1:],I[2:])]
  if all(z>0 for z in O):U[I[0]][I[-1]]=max(U[I[0]][I[-1]],len(I)-1)
  if all(z<0 for z in O):C[I[0]][I[-1]]=max(C[I[0]][I[-1]],len(I)-1)
 return U,C
def table(P,t):
 n=len(P);U,C=ranks(P);E=[];D=0
 for j in range(n):
  E.append(max([max(U[i][j] for i in range(n))]+[E[i]+U[i][j]+C[i][j]-1-t[i] for i in range(j)]));D=max(D,E[j]+max(C[j])-t[j])
 F=[D+z-e for z,e in zip(t,E)];return D,E,F
def scan(P,E,F):
 X=E[:];Y=F[:];S={}
 for i,j in sorted(combinations(range(len(P)),2),key=lambda z:-Fraction(P[z[1]][1]-P[z[0]][1],P[z[1]][0]-P[z[0]][0])):
  X[i]=min(X[i],X[j]-1);Y[j]=min(Y[j],Y[i]-1);S[i,j]=(X[i],X[j],Y[i],Y[j])
 return S
def calc(P,t,D,E,F,S,I):
 PP=[P[i] for i in I];U,C=ranks(PP);m={i:E[i]+F[i] for i in I};ds={i:[10**9]*m[i]+[0] for i in I};edges={i:[] for i in I}
 for a,b in combinations(range(len(I)),2):
  i,j=I[a],I[b];Xi,Xj,Yi,Yj=S[i,j]
  edges[j].extend([(i,Xj,Xi,Xj-Xi-1),(i,m[j]-Yj,m[i]-Yi,Yi-Yj-1),(i,E[j],E[i],F[i]+E[j]-D-U[a][b]-C[a][b]+1)])
 for j in reversed(I):
  x=ds[j]
  for k in range(1,len(x)):x[k]=min(x[k],x[k-1])
  for k in reversed(range(len(x)-1)):x[k]=min(x[k],x[k+1]+1)
  for i,a,b,w in edges[j]:
   assert w>=0
   ds[i][b]=min(ds[i][b],x[a]+w)
 return min(D,min(ds[i][0] for i in I))

from itertools import combinations as choose
def graph(P,t,D,E,F,S,I):
 PP=[P[i] for i in I]; U,C=ranks(PP);m={i:E[i]+F[i] for i in I};G={(i,k):[] for i in I for k in range(m[i]+1)}
 for i in I:
  for k in range(m[i]):
   G[i,k].append(((i,k+1),0));G[i,k+1].append(((i,k),1))
 for a,b in combinations(range(len(I)),2):
  i,j=I[a],I[b];xi,xj,yi,yj=S[i,j]
  for s,z,w in [(xj,xi,xj-xi-1),(m[j]-yj,m[i]-yi,yi-yj-1),(E[j],E[i],F[i]+E[j]-D-U[a][b]-C[a][b]+1)]:
   assert w>=0;G[j,s].append(((i,z),w))
 return m,G
def shortest(P,t,D,E,F,S,I):
 m,G=graph(P,t,D,E,F,S,I);dist={v:10**8 for v in G};prev={};pq=[]
 for i in I:dist[i,m[i]]=0;heapq.heappush(pq,(0,(i,m[i])))
 while pq:
  d,u=heapq.heappop(pq)
  if d!=dist[u]:continue
  for v,w in G[u]:
   z=d+w
   if z<dist[v]:dist[v]=z;prev[v]=(u,w);heapq.heappush(pq,(z,v))
 K=min(D,min(dist[i,0] for i in I))
 assert K==calc(P,t,D,E,F,S,I)
 return K,dist,prev,m,G
def legal(P,t,D,E,F):
 if not P:return
 U,C=ranks(P);n=len(P)
 assert all(E[i]>=max(U[j][i] for j in range(n)) and F[i]>=max(C[i]) and E[i]+F[i]-D==t[i] for i in range(n))
 assert all(F[i]+E[j]>=D+U[i][j]+C[i][j]-1 for i,j in combinations(range(n),2))
def literal(m,G,I,k):
 if any(m[i]<k for i in I):return False
 choices={}
 for i in I:
  choices[i]=[]
  for M in choose(range(m[i]),k):
   T=[sum(x<j for x in M) for j in range(m[i]+1)]
   choices[i].append(T)
 # Check all between-label arrow inequalities, chains already monotone.
 cross={}
 for u,arcs in G.items():
  for v,w in arcs:
   if u[0]!=v[0]:cross.setdefault((v[0],u[0]),[]).append((v[1],u[1],w))
 order=sorted(I,key=lambda i:len(choices[i]));A={}
 def dfs(c):
  if c==len(order):return True
  i=order[c]
  for z in choices[i]:
   ok=True
   for j,q in A.items():
    if i<j:
     if any(z[b]<q[a]-w for b,a,w in cross.get((i,j),[])):ok=False;break
    else:
     if any(q[b]<z[a]-w for b,a,w in cross.get((j,i),[])):ok=False;break
   if not ok:continue
   A[i]=z
   if dfs(c+1):return True
   del A[i]
  return False
 return dfs(0)
def validate_erase(P,t,D,E,F,S,I,k,dist,m,G):
 Z={v:max(0,k-d) for v,d in dist.items()}
 assert all(Z[i,0]==0 and Z[i,m[i]]==k for i in I)
 assert all(Z[v]>=Z[u]-w for u,arcs in G.items() for v,w in arcs)
 assert all(Z[i,j+1]-Z[i,j] in (0,1) for i in I for j in range(m[i]))
 EE=[E[i]-Z[i,E[i]] for i in I]
 FF=[F[i]-k+Z[i,E[i]] for i in I]
 legal([P[i] for i in I],[t[i] for i in I],D-k,EE,FF)
def event_states(P,E,F,allslopes):
 n=len(P);X=E[:];Y=F[:];out=[(X[:],Y[:])]
 events={}
 for i,j in combinations(range(n),2):
  theta=Fraction(P[j][1]-P[i][1],P[j][0]-P[i][0]);events.setdefault(theta,[]).append((i,j))
 for theta in allslopes:
  for i,j in events.get(theta,[]):
   X[i]=min(X[i],X[j]-1);Y[j]=min(Y[j],Y[i]-1)
  out.append((X[:],Y[:]))
 return out
def retime(P,t,D,E,F,I,Dp):
 PP=[P[i] for i in I];tt=[t[i] for i in I];d0,L,_=table(PP,tt);k=D-Dp;assert Dp>=d0
 EE=[max(L[a],E[i]-k) for a,i in enumerate(I)];FF=[Dp+z-e for z,e in zip(tt,EE)]
 legal(PP,tt,Dp,EE,FF)
 assert all(E[i]-k<=EE[a]<=E[i] and F[i]-k<=FF[a]<=F[i] for a,i in enumerate(I))
 slopes=sorted(set(Fraction(P[j][1]-P[i][1],P[j][0]-P[i][0]) for i,j in combinations(range(len(P)),2)),reverse=True)
 O=event_states(P,E,F,slopes);N=event_states(PP,EE,FF,slopes)
 R=[([min(x[i],xx[a]) for a,i in enumerate(I)],[min(y[i],yy[a]) for a,i in enumerate(I)]) for (x,y),(xx,yy) in zip(O,N)]
 assert R[0]==(EE,FF)
 for (x,y),(xx,yy) in zip(O,R):
  assert all(0<=x[i]-xx[a]<=k and 0<=y[i]-yy[a]<=k for a,i in enumerate(I))
 for a,b in combinations(range(len(I)),2):
  theta=Fraction(PP[b][1]-PP[a][1],PP[b][0]-PP[a][0]);x,y=R[slopes.index(theta)+1]
  assert x[a]<x[b] and y[a]>y[b]
 moves=0;retiming=0
 for a,i in enumerate(I):
  old=[(0,0)]+[(x[i],y[i]) for x,y in reversed(O)]
  new=[(0,0)]+[(x[a],y[a]) for x,y in reversed(R)]
  ow=[];nw=[];ox=oy=nx=ny=0
  for z in range(1,len(old)):
   dx=old[z][0]-old[z-1][0];dy=old[z][1]-old[z-1][1]
   ex=new[z][0]-new[z-1][0];ey=new[z][1]-new[z-1][1]
   assert min(dx,dy,ex,ey)>=0
   if z>1:assert sum((dx+ex>0,dy+ey>0))<=1
   for d,e,axis in [(dx,ex,0),(dy,ey,1)]:
    b=min(d,e)
    for oo,nn in [(1,1)]*b+[(1,0)]*(d-b)+[(0,1)]*(e-b):
     if oo:ow.append(1 if axis==0 else -1)
     if nn:nw.append(1 if axis==0 else -1)
     if axis==0:ox+=oo;nx+=nn
     else:oy+=oo;ny+=nn
     assert 0<=ox-nx<=k and 0<=oy-ny<=k
     moves+=1
   if z>1 and (ex>dx or ey>dy):retiming+=1
  assert (ox,oy)==(E[i],F[i]) and (nx,ny)==(EE[a],FF[a])
  hx=hy=0
  for z in range(max(len(ow),len(nw))):
   if z<len(ow):hx+=ow[z]
   if z<len(nw):hy+=nw[z]
   assert abs(hx-hy)<=2*k
 return moves,retiming
stats={s:0 for s in ['stocks','substocks','dijkstra_linear_matches','literal_checks','literal_rejects','legal_erasures','strict_erasure_loss','retimings','retiming_moves','retimed_more_than_old_at_event']}
rng=Random(924118)
for z in range(150):
 n=rng.randrange(2,8)
 while True:
  P=list(enumerate(rng.sample(range(-12000,12000),n)))
  if all(ori(P,*q) for q in combinations(range(n),3)):break
 t=[rng.randrange(4) for _ in P];D,E,F=table(P,t)
 a,b=rng.randrange(2),rng.randrange(2);D+=a+b;E=[x+a for x in E];F=[x+b for x in F]
 legal(P,t,D,E,F);S=scan(P,E,F);stats['stocks']+=1
 for zz in range(10):
  I=sorted(rng.sample(range(n),rng.randrange(1,n+1)))
  K,dist,prev,m,G=shortest(P,t,D,E,F,S,I);stats['substocks']+=1;stats['dijkstra_linear_matches']+=1
  true=table([P[i] for i in I],[t[i] for i in I])[0];assert K<=D-true;stats['strict_erasure_loss']+=K<D-true
  validate_erase(P,t,D,E,F,S,I,K,dist,m,G);stats['legal_erasures']+=1
  if K:validate_erase(P,t,D,E,F,S,I,rng.randrange(K+1),dist,m,G);stats['legal_erasures']+=1
  if len(I)<=4:
   for k in range(min(D,2)+1):
    ok=literal(m,G,I,k);assert ok==(k<=K)
    stats['literal_checks']+=1;stats['literal_rejects']+=not ok
  d2=rng.randrange(true,D+1);moves,r=retime(P,t,D,E,F,I,d2)
  stats['retimings']+=1; stats['retiming_moves']+=moves;stats['retimed_more_than_old_at_event']+=r
P=list(enumerate([6546,-8492,2047,513,-3869,6338]));t=[0,3,3,3,0,3];I=[0,2,3,4,5];assert all(ori(P,*q) for q in combinations(range(len(P)),3))
D,E,F=table(P,t);S=scan(P,E,F);K,dist,prev,m,G=shortest(P,t,D,E,F,S,I)
d2=table([P[i] for i in I],[t[i] for i in I])[0];assert (D,d2,K)==(4,3,0)
assert not literal(m,G,I,1)
v=next((i,0) for i in I if not dist[i,0]);path=[v]
while v in prev:
 u,w=prev[v];assert w==0;path.append(u);v=u
assert v[1]==m[v[0]]
moves,r=retime(P,t,D,E,F,I,d2);assert r>0
counter=dict(P=P,t=t,I=I,D=D,E=E,F=F,D_Q=d2,K=K,zero_path=path[::-1],retiming_moves=moves,retiming_extra_events=r)
P=list(enumerate([0,10,49,50,52,55,59]));t=[0,0,2,2,1,1,1]
D,E,F=table(P,t);assert D==3 and all(ori(P,*q) for q in combinations(range(len(P)),3))
ws=[4,4,1,1,2,2,2]; Z=[];massone=[]
for M in range(1,1<<7):
 I=[i for i in range(7) if M>>i&1]
 if table([P[i] for i in I],[t[i] for i in I])[0]==0:
  Z.append(M);W=sum(ws[i] for i in I);assert W<=4
  if W==4:massone.append(M)
assert all(not(M&12) for M in massone)
from functools import lru_cache
@lru_cache(None)
def part(M):
 if not M:return 0
 return 1+min(part(M^s) for s in Z if s&M==s and s&(M&-M))
assert part(127)==5
negative=dict(P=P,t=t,D=D,budget_zero_masks=Z,mass_one_masks=massone,min_partition=5)
print(json.dumps(dict(stats=stats,strict_drop_counter=counter,fractional_cover_counter=negative),indent=2,sort_keys=True))
