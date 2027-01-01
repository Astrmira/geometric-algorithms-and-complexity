from fractions import Fraction as F
from itertools import combinations
import random,json
checks=0
def ck(x):
 global checks
 checks+=1
 assert x
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def sub(a,b):return (a[0]-b[0],a[1]-b[1])
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def area(a,b,c):return cross(sub(b,a),sub(c,a))
def crossing(e,u,v):
 p,q=e;E=sub(q,p);V=sub(v,u);D=sub(u,p);den=cross(E,V)
 if den==0:return False,False
 t=F(cross(D,V),den);s=F(cross(D,E),den)
 if not (0<t<1 and 0<s<1):return False,False
 z0=p[2]+t*(q[2]-p[2]);z1=u[2]+s*(v[2]-u[2]);ck(z0!=z1);return True,z1<z0
def beneath(p,a,b,c):
 den=area(a,b,c);X=F(area(p,b,c),den);Y=F(area(a,p,c),den);Z=F(area(a,b,p),den)
 ck(X+Y+Z==1)
 if min(X,Y,Z)<=0:return False
 z=X*a[2]+Y*b[2]+Z*c[2];ck(z!=p[2]);return z<p[2]
def trace_depth(P,w):
 n=len(P);D=[[sum(w)]*n for _ in range(n)];E0=0
 for i,j,k in combinations(range(n),3):
  x,y,z=P[i];a,b,c=(P[j][0]-x,P[j][1]-y,P[j][2]-z);d,e,f=(P[k][0]-x,P[k][1]-y,P[k][2]-z)
  det=a*e-b*d
  if det==0:return None,None
  u=c*e-b*f;v=a*f-c*d
  signs=[((h-z)*det-u*(s-x)-v*(t-y))*(1 if det>0 else -1) for s,t,h in P]
  if any(signs[h]==0 for h in range(n) if h not in (i,j,k)):return None,None
  B=[h for h in range(n) if signs[h]<0];b=sum(w[h] for h in B)
  if not B:E0+=1
  for p,q in combinations(B,2):
   if b<D[p][q]:D[p][q]=D[q][p]=b
  for p in B:
   for q in (i,j,k):
    z=b+w[q]
    if z<D[p][q]:D[p][q]=D[q][p]=z
  for p,q in combinations((i,j,k),2):
   z=b+w[p]+w[q]
   if z<D[p][q]:D[p][q]=D[q][p]=z
 return D,E0
def mincover(n,others,edges,w):
 best=sum(w[i] for i in others)
 masks=[sum(1<<i for i in e) for e in edges]
 for r in range(len(others)+1):
  for S in combinations(others,r):
   cost=sum(w[i] for i in S)
   if cost>=best:continue
   m=sum(1<<i for i in S)
   if all(m&e for e in masks):best=cost
 return best
def flowcover(A,B,edges,w):
 n=len(w);s=n;t=n+1;C=[[0]*(n+2) for _ in range(n+2)];total=0
 for i in A:C[s][i]=w[i]
 for i in B:C[i][t]=w[i]
 for u,v in edges:
  if u in B:u,v=v,u
  ck(u in A and v in B);C[u][v]=sum(w)+1
 while True:
  par={s:-1};Q=[s]
  for u in Q:
   for v,val in enumerate(C[u]):
    if val>0 and v not in par:par[v]=u;Q.append(v)
  if t not in par:break
  val=sum(w)+1;v=t
  while v!=s:u=par[v];val=min(val,C[u][v]);v=u
  v=t
  while v!=s:u=par[v];C[u][v]-=val;C[v][u]+=val;v=u
  total+=val
 return total
stats=dict(banks=0,source_pairs=0,actual_crossing_checks=0,dominance_checks=0,triangle_obstruction_checks=0,lower_crossing_edges=0,endpoint_triangle_edges=0,weighted_hypergraph_covers=0,bipartite_dual_checks=0,planar_two_trace_checks=0,hidden_points=0)
rng=random.Random(551297)
for n in range(4,12):
 for rep in range(40):
  mode=rep%5;P=[]
  for i in range(n):
   x=rng.randrange(-170,171);y=rng.randrange(-170,171)
   if mode==0:z=rng.randrange(-1000,1001)
   elif mode==1:z=x*x+y*y+rng.randrange(-1,2)
   elif mode==2:z=-x*x-y*y+rng.randrange(-1,2)
   elif mode==3:z=rng.randrange(-100,101)+100000*(i%3)
   else:z=x*x+y*y+rng.randrange(-10000,10001)
   P.append((x,y,z))
  w=[rng.randrange(1,10) for _ in range(n)];D,_=trace_depth(P,w)
  if D is None:continue
  V=[i for i in range(n) if not any(beneath(P[i],P[a],P[b],P[c]) for a,b,c in combinations([j for j in range(n) if j!=i],3))]
  stats['hidden_points']+=n-len(V);G2=[]
  for a,b in combinations(range(n),2):
   p,q=P[a],P[b];E=sub(q,p);N=dot(E,E);O=[i for i in range(n) if i not in (a,b)];A=[];B=[];coord={}
   for i in O:
    d=sub(P[i],p);x=F(dot(d,E),N);y=F(cross(E,d),N);z=F(P[i][2]-p[2])-x*(q[2]-p[2]);ck(y!=0);coord[i]=(x/y,1/y,z/y)
    (A if y>0 else B).append(i)
   E2=[];E3=[]
   for u,v in combinations(O,2):
    cr,low=crossing((p,q),P[u],P[v]);stats['actual_crossing_checks']+=1
    if (u in A)!=(v in A):
     l,r=(u,v) if u in A else (v,u);x,y,z=coord[l];xx,yy,zz=coord[r]
     ck((x>xx and x-y<xx-yy)==cr);ck((x>xx and x-y<xx-yy and z<zz)==low);stats['dominance_checks']+=1
    else:ck(not cr and not low)
    if low:E2.append((u,v))
   for u,v,k in combinations(O,3):
    z1=beneath(p,P[u],P[v],P[k]);z2=beneath(q,P[u],P[v],P[k])
    if z1 or z2:E3.append((u,v,k))
    stats['triangle_obstruction_checks']+=2
   C=mincover(n,O,E2+E3,w);ck(D[a][b]==w[a]+w[b]+C);stats['weighted_hypergraph_covers']+=1
   if a in V and b in V:ck(not E3)
   if not E3:ck(flowcover(A,B,E2,w)==C);stats['bipartite_dual_checks']+=1
   if not E2 and not E3:G2.append((a,b))
   stats['lower_crossing_edges']+=len(E2);stats['endpoint_triangle_edges']+=len(E3);stats['source_pairs']+=1
  for (a,b),(u,v) in combinations(G2,2):
   if len({a,b,u,v})<4:continue
   ck(not crossing((P[a],P[b]),P[u],P[v])[0]);stats['planar_two_trace_checks']+=1
  ck(len(G2)<=3*n-6);stats['banks']+=1
print(json.dumps(dict(checks=checks,stats=stats),sort_keys=True))
