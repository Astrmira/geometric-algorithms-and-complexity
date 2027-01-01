#!/usr/bin/env python3
from random import Random
from fractions import Fraction as Q
from itertools import combinations
from math import comb,ceil
import json

def orient(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])

def ranks(P):
 n=len(P);U=[[0]*n for _ in P];C=[[0]*n for _ in P]
 for a in range(n):
  u=[[0]*n for _ in P];c=[[0]*n for _ in P]
  for j in range(a+1,n):
   u[a][j]=c[a][j]=1
   for i in range(a+1,j):
    for h in range(a,i):
     z=orient(P[h],P[i],P[j])
     if z>0 and u[h][i]:u[i][j]=max(u[i][j],u[h][i]+1)
     if z<0 and c[h][i]:c[i][j]=max(c[i][j],c[h][i]+1)
   U[a][j]=max(row[j] for row in u);C[a][j]=max(row[j] for row in c)
 return U,C

def legal(P,D,E,F):
 U,C=ranks(P);n=len(P)
 assert all(orient(*q)!=0 for q in combinations(P,3))
 assert all(E[i]>=max(U[h][i] for h in range(n)) and F[i]>=max(C[i]) and E[i]+F[i]>=D for i in range(n))
 assert all(F[i]+E[j]>=D+U[i][j]+C[i][j]-1 for i,j in combinations(range(n),2))
 return U,C

def cv(n,k):return comb(n,k) if 0<=k<=n else 0
def sector(P):
 n=len(P);U,C=ranks(P);outB=[0]*n;outC=[0]*n
 for i,j in sorted(combinations(range(n),2),key=lambda ij:Q(P[ij[1]][1]-P[ij[0]][1],P[ij[1]][0]-P[ij[0]][0])):
  if P[i][1]<P[j][1]:outB[i]=max(outB[i],outB[j]+1)
 for i,j in sorted(combinations(range(n),2),key=lambda ij:Q(P[ij[1]][1]-P[ij[0]][1],P[ij[1]][0]-P[ij[0]][0]),reverse=True):
  if P[i][1]>P[j][1]:outC[i]=max(outC[i],outC[j]+1)
 chi=max([0 if n==0 else 1]+[U[i][j]+C[i][j] for i,j in combinations(range(n),2)])
 W=sorted((-y,x) for x,y in P);Ur,Cr=ranks(W)
 assert max(map(max,Ur),default=0)==max([0]+[x+y for x,y in zip(outB,outC)])
 return {"a":max(map(max,U),default=0),"b":max([0]+[x+y for x,y in zip(outB,outC)]),
         "d":max(outC,default=0),"chi":chi,"cap":max(map(max,C),default=0),
         "Bcap":outB,"Ccup":outC}
def to_sector(P):
 z=P[-1];out=[]
 for x,y in P[:-1]:
  x-=z[0];y-=z[1];assert x<0
  out.append((Q(-1,x),Q(-y,x)))
 return out
def from_sector(QP):
 assert all(x>0 for x,y in QP)
 return [(-1/Q(x),Q(y)/x) for x,y in QP]+[(Q(0),Q(0))]
def check_bridge(P):
 QP=to_sector(P);s=sector(QP);U,C=ranks(P);n=len(P)
 U0,C0=ranks(QP)
 assert all(U[i][j]==U0[i][j] and C[i][j]==C0[i][j] for i,j in combinations(range(n-1),2))
 assert all(U[i][-1]==1+s["Ccup"][i] and C[i][-1]==1+s["Bcap"][i] for i in range(n-1))
 assert max(U[i][-1] for i in range(n))==s["d"]+1
 assert all(orient(*q)!=0 for q in combinations(QP,3))
 assert len({y for x,y in QP})==len(QP)
 return s
def slope(P,i,j):return Q(P[j][1]-P[i][1],P[j][0]-P[i][0])
def place_right(L,R):
 dy=L[-1][1]+1-R[0][1];R=[(x,y+dy) for x,y in R]
 vals=[slope(P,i,j) for P in (L,R) for i,j in combinations(range(len(P)),2)]
 th=min(vals+[Q(1)]);spread=R[-1][1]-L[0][1]
 dx=L[-1][0]+ceil(Q(spread)/th)+1-R[0][0]
 return L+[(x+dx,y) for x,y in R]
def local(a,b):
 if a==0 or b==0:return [(0,0)]
 return place_right(local(a,b-1),local(a-1,b))
def clone(P,D,E,F,N,A):
 t=[e+f-D for e,f in zip(E,F)];B=D+N-A
 H=1+max(abs(slope(P,i,j)) for i,j in combinations(range(len(P)),2))
 # rational affine shear preserves GP and true ranks
 old=[(Q(x),Q(y)-H*x) for x,y in P]
 groups=[];parents=[]
 for i in range(len(P)-1):
  a=A-E[i];b=B-F[i]
  if min(a,b)<0:continue
  V=local(a,b);assert len(V)==cv(a+b,a)
  assert all(x<xx and y<yy for (x,y),(xx,yy) in zip(V,V[1:]))
  scale=max(1,max(max(abs(x),abs(y)) for x,y in V))
  groups.append((i,[(Q(x,scale),Q(y,scale)) for x,y in V]))
 groups.append((len(P)-1,[(Q(0),Q(0))]))
 assert sum(len(V) for i,V in groups)-1==sum(cv(N-t[i],A-E[i]) for i in range(len(P)-1))
 eps=Q(1,10)
 while True:
  P1=[];I=[]
  for i,V in groups:
   for x,y in V:P1.append((old[i][0]+eps*x,old[i][1]+eps*y));I.append(i)
  if not all(P1[i][0]<P1[i+1][0] for i in range(len(P1)-1)):eps/=10;continue
  if not all((slope(P1,i,j)>0)==(I[i]==I[j]) for i,j in combinations(range(len(P1)),2)):eps/=10;continue
  if not all(len(set(I[i] for i in q))<3 or
             orient(*(P1[i] for i in q))*orient(*(old[I[i]] for i in q))>0
             for q in combinations(range(len(P1)),3)):eps/=10;continue
  break
 n=len(P1);U,C=legal(P1,D,[A]*(n-1)+[2],[B]*(n-1)+[D-2])
 ss=check_bridge(P1)
 assert ss["a"]<=A and ss["b"]<=N+1-A and ss["d"]<=1 and ss["chi"]<=N+1
 assert ss["cap"]<=B
 return len(P1)-1,eps

def main():
 rng=Random(776291);stats={"reverse_stocks":0,"reverse_D2":0,"reverse_vertices":0,
                         "clone_stocks":0,"clone_vertices":0,"clone_max":0}
 # Reverse actual sector banks; choose params with or without slack.
 for z in range(680):
  n=rng.randrange(2,12)
  QP=list(zip(sorted(rng.sample(range(1,100000),n)),rng.sample(range(-100000,100001),n)))
  if any(orient(*q)==0 for q in combinations(QP,3)):continue
  s=sector(QP)
  if s["d"]>1:continue
  a=max(1,s["a"])+rng.randrange(0,2)
  b=max(1,s["b"],s["chi"]-a)+rng.randrange(0,2)
  D=max(2,a)
  P=from_sector(QP);assert to_sector(P)==[(Q(x),Q(y)) for x,y in QP]
  legal(P,D,[a]*n+[2],[D+b-1]*n+[D-2]);ss=check_bridge(P);assert ss==s
  stats["reverse_stocks"]+=1;stats["reverse_vertices"]+=n
  if s["cap"]<=b+1:
   legal(P,2,[a]*n+[2],[b+1]*n+[0]);stats["reverse_D2"]+=1
 # Forward actual leading boundary banks with heterogeneous costs.
 for z in range(380):
  n=rng.randrange(3,9);P=list(enumerate(rng.sample(range(-10000,10001),n)))
  if any(orient(*q)==0 for q in combinations(P,3)):continue
  U,C=ranks(P);u=[max(U[h][i] for h in range(n)) for i in range(n)];v=[max(C[i]) for i in range(n)]
  if u[-1]>2:continue
  D=rng.randrange(2,6);E=[u[i]+rng.randrange(0,3) for i in range(n-1)]+[2]
  F=[max([v[i],D-E[i]]+[D+U[i][j]+C[i][j]-1-E[j] for j in range(i+1,n)]) for i in range(n-1)]+[D-2]
  legal(P,D,E,F);t=[e+f-D for e,f in zip(E,F)];N=max(t)
  for A in range(1,N+1):
   k=sum(cv(N-t[i],A-E[i]) for i in range(n-1))
   if not 1<=k<=32:continue
   m,eps=clone(P,D,E,F,N,A);assert k==m
   stats["clone_stocks"]+=1;stats["clone_vertices"]+=m;stats["clone_max"]=max(stats["clone_max"],m)
 # A fixed prefix-cylinder Hall failure on true sector d1 zero surplus.
 P=list(enumerate([69729,58166,36146,9848,71602]))
 s=sector(P);assert (s["a"],s["b"],s["d"],s["chi"],s["cap"])==(2,2,1,4,3)
 X=[0]*5;Y=[0]*5;w=['']*5
 for i,j in sorted(combinations(range(5),2),key=lambda ij:slope(P,*ij),reverse=True):
  if P[i][1]>P[j][1]:continue
  a=max(0,X[j]+1-X[i]);b=max(0,Y[i]+1-Y[j]);X[i]+=a;Y[j]+=b
  w[i]+='1'*a;w[j]+='0'*b
 assert w==['1','1','1','1','0'] and cv(3,1)==3
 # This stock also maps to actual D2 boundary with all old fees 3.
 QP=[(x+1,y) for x,y in P];PP=from_sector(QP);legal(PP,2,[2]*5+[2],[3]*5+[0])
 print(json.dumps({"stats":stats,"prefix_obstruction":{"a":2,"b":2,"K":4,"words":w,"demand":4,"capacity":3}},indent=2,sort_keys=True))
if __name__=="__main__":main()
