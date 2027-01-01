import itertools as it,sys,json,collections
from fractions import Fraction as F
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def sg(x):return (x>0)-(x<0)
def cot(P,a,v,b):
 r=sub(P[a],P[v]);s=sub(P[b],P[v]);return dot(r,s)/abs(cross(r,s))
def sinsq(P,a,v,b):
 r=sub(P[a],P[v]);s=sub(P[b],P[v]);return cross(r,s)**2/(dot(r,r)*dot(s,s))
def solve(A,b):
 A=[list(row)+[z] for row,z in zip(A,b)];n=len(A)
 for c in range(n):
  j=next(j for j in range(c,n) if A[j][c])
  A[c],A[j]=A[j],A[c];p=A[c][c];A[c]=[x/p for x in A[c]]
  for i in range(c+1,n):
   if A[i][c]:
    s=A[i][c];A[i]=[x-s*y for x,y in zip(A[i],A[c])]
 X=[F(0)]*n
 for i in reversed(range(n)):X[i]=A[i][-1]-sum(A[i][j]*X[j] for j in range(i+1,n))
 return X
def side(a,b):return tuple(sorted((a,b)))
def circle(P,T):
 a,b,c=T;u=sub(P[b],P[a]);v=sub(P[c],P[a]);r=dot(P[b],P[b])-dot(P[a],P[a]);s=dot(P[c],P[c])-dot(P[a],P[a]);D=cross(u,v)
 if not D:return None
 x=(r*v[1]-s*u[1])/D;y=(u[0]*s-v[0]*r)/D
 return x,y,dot(P[a],P[a])-x*P[a][0]-y*P[a][1]
def strict_triangles(P,T):
 for t in T:
  Q=circle(P,t)
  if Q is None:return False
  if any(dot(p,p)-Q[0]*p[0]-Q[1]*p[1]-Q[2]<=0 for i,p in enumerate(P) if i not in t):return False
 return True
def bfs(adj,s):
 dist={s:0};q=[s]
 for i in q:
  for j in adj[i]:
   if j not in dist:dist[j]=dist[i]+1;q.append(j)
 return dist
def sqnorm(v):return sum(x*x for x in v)
def calc(r):
 P=[tuple(map(F,p)) for p in r["P"]];T=[tuple(t) for t in r["triangles"]];n=len(P)
 E=sorted({side(i,j) for t in T for i,j in it.combinations(t,2)});m=len(E);ix={e:k for k,e in enumerate(E)}
 J=sorted({side(Z[0],Z[k]) for Z in [z["cell"] for z in r["cells"]] for k in range(2,len(Z)-1)});G=set(E)-set(J)
 K=[[F(0)]*m for i in E];adj=[set() for _ in E];counts=collections.Counter();loc=[];s0=F(1);obtuse=0
 for t in T:
  ee=[];cc=[]
  for v in t:
   a,b=sorted(set(t)-{v});e=side(a,b);ee.append(ix[e]);counts[e]+=1;c=cot(P,a,v,b);cc.append(c);s0=min(s0,sinsq(P,a,v,b))
  obtuse+=any(z<0 for z in cc)
  M=[[F(0)]*3 for _ in range(3)]
  for i,j in it.combinations(range(3),2):
   k=3-i-j;c=cc[k];M[i][i]+=c;M[j][j]+=c;M[i][j]-=c;M[j][i]-=c
   adj[ee[i]].add(ee[j]);adj[ee[j]].add(ee[i])
  assert all(sum(v)==0 for v in M)
  assert all(M[i][i]*M[j][j]-M[i][j]**2==1 for i,j in it.combinations(range(3),2))
  for i in range(3):
   for j in range(3):K[ee[i]][ee[j]]+=M[i][j]
  loc.append((t,ee,M))
 for t,ee,M in loc:
  for N in [[[M[i][j]-s0/F(6)*(2 if i==j else -1) for j in range(3)] for i in range(3)], [[F(2)/s0*(2 if i==j else -1)-M[i][j] for j in range(3)] for i in range(3)]]:
   assert N[0][0]>0 and N[0][0]*N[1][1]-N[0][1]**2>0
 D=max(max(bfs(adj,i).values()) for i in range(m));assert all(len(bfs(adj,i))==m for i in range(m))
 # Desired negative independent artificial bends; construct compatible a by boundary forest.
 b={e:-F(1+i%7) for i,e in enumerate(J)};a=[F(0)]*m
 for e,v in b.items():a[ix[e]]=v
 H=sorted({i for e,k in counts.items() if k==1 for i in e})
 pg=[set() for _ in P]
 for i,j in G:pg[i].add(j);pg[j].add(i)
 q=H[:];parent={v:None for v in H}
 for i in q:
  for j in sorted(pg[i]):
   if j not in parent:parent[j]=i;q.append(j)
 assert len(q)==n
 for v in reversed(q):
  if parent[v] is not None:
   e=side(v,parent[v]);assert a[ix[e]]==0
   a[ix[e]]=-sum(a[k] for k,z in enumerate(E) if v in z)
 hull=next(e for e in E if counts[e]==1);assert a[ix[hull]]==0
 a[ix[hull]]=-sum(a)
 assert not sum(a) and all(not sum(a[k] for k,e in enumerate(E) if v in e) for v in set(range(n))-set(H))
 # Gauge solve for x, then mean-zero x.
 x=[F(0)]+solve([row[1:] for row in K[1:]],a[1:]);mu=sum(x)/m;x=[z-mu for z in x]
 assert all(dot(row,x)==v for row,v in zip(K,a)) and sum(x)==0
 # Independently reconstruct every angular velocity and physical position velocity.
 diff=[[] for _ in E];angles=[]
 for t,ee,M in loc:
  al=[dot(row,[x[e] for e in ee]) for row in M];angles.extend(al)
  assert sum(al)==0
  for k,v in enumerate(t):
   i,j=sorted(set(t)-{v});e=ix[side(v,i)];f=ix[side(v,j)];z=sg(cross(sub(P[i],P[v]),sub(P[j],P[v])))*al[k]
   diff[e].append((f,z));diff[f].append((e,-z))
 om={0:F(0)};q=[0]
 for i in q:
  for j,z in diff[i]:
   if j in om:assert om[j]==om[i]+z
   else:om[j]=om[i]+z;q.append(j)
 assert len(om)==m
 vdiff=[[] for _ in P]
 for k,(i,j) in enumerate(E):
  p=sub(P[j],P[i]);v=(x[k]*p[0]-om[k]*p[1],x[k]*p[1]+om[k]*p[0])
  vdiff[i].append((j,v));vdiff[j].append((i,(-v[0],-v[1])))
 U={0:(F(0),F(0))};q=[0]
 for i in q:
  for j,v in vdiff[i]:
   pp=tuple(x+y for x,y in zip(U[i],v))
   if j in U:assert U[j]==pp
   else:U[j]=pp;q.append(j)
 assert len(U)==n
 # Independent direct physical angular/scale derivatives and local target.
 for k,(i,j) in enumerate(E):
  p=sub(P[j],P[i]);u=sub(U[j],U[i]);assert dot(p,u)/dot(p,p)==x[k] and cross(p,u)/dot(p,p)==om[k]
 aa=[F(0)]*m
 for t,ee,M in loc:
  for v,e in zip(t,ee):
   i,j=sorted(set(t)-{v});r1=sub(P[i],P[v]);r2=sub(P[j],P[v]);dv1=sub(U[i],U[v]);dv2=sub(U[j],U[v])
   z=sg(cross(r1,r2))*(cross(r2,dv2)/dot(r2,r2)-cross(r1,dv1)/dot(r1,r1));aa[e]+=z
 assert aa==a
 # Verify graph spectral upper bounds using a rational lower bound on λ and sin η.
 lam=F(2,(m-1)*D)
 assert sqnorm(x) <= (6/(s0*lam))**2*sqnorm(a)
 assert sqnorm(angles) <= 36/(s0*s0*lam)*sqnorm(a)
 assert max(z*z for z in om.values()) <= 36*D/(s0*s0*lam)*sqnorm(a)
 # Explicit physical t search checked by all triangle-circle powers. This is a control,
 # not proof of the analytic t bound.
 t=F(1,2)
 for step in range(600):
  P1=[tuple(p[j]+t*U[i][j] for j in range(2)) for i,p in enumerate(P)]
  if strict_triangles(P1,T):break
  t/=2
 else:raise AssertionError("no physical triangulation")
 return {"x":list(map(str,x)),"a":list(map(str,a)),"U":[list(map(str,U[i])) for i in range(n)],"t":str(t),"counts":{"n":n,"edges":m,"triangles":len(T),"artificial":len(J),"boundary":len(H),"obtuse_triangles":obtuse,"edge_graph_diameter":D,"sine_square_lower":str(s0),"lambda_lower":str(lam),"exact_triangle_power_checks":len(T)*(n-3),"halves":step}}
if __name__=="__main__":print(json.dumps(calc(json.loads(sys.stdin.read())),sort_keys=True,separators=(",",":")))
