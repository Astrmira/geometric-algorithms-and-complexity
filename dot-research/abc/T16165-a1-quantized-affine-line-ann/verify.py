from itertools import combinations
from random import Random
from functools import cmp_to_key
from fractions import Fraction as F
from math import isqrt
from collections import defaultdict
from bisect import bisect_right
import json
def ed(a,b):return tuple(sorted((a,b)))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def d2(a,b):z=sub(a,b);return dot(z,z)
def graph(n,E):
 A=[[]for _ in range(n)]
 for a,b in E:A[a].append(b);A[b].append(a)
 return A
def check(P,E):
 n=len(P);assert len(E)==n-1 and len(set(P))==n;A=graph(n,E);D=[[d2(x,y)for y in P]for x in P]
 for s in range(n):
  for t in range(n):
   if s!=t:assert any(D[u][t]<D[s][t]for u in A[s])
 return A
def components(A,S,p):
 seen={p};R=[]
 for v in A[p]:
  if v not in S or v in seen:continue
  Q=[v];seen.add(v)
  for u in Q:
   for w in A[u]:
    if w in S and w not in seen:seen.add(w);Q.append(w)
  R.append(set(Q))
 assert set().union(*R,{p})==S
 return R
def centroid(A,S):
 root=min(S);parent={root:-1};Q=[root]
 for u in Q:
  for v in A[u]:
   if v in S and v not in parent:parent[v]=u;Q.append(v)
 size={u:1 for u in S}
 for u in Q[:0:-1]:size[parent[u]]+=size[u]
 for p in Q:
  if max([len(S)-size[p]]+[size[v]for v in A[p]if v in S and parent.get(v)==p])<=len(S)//2:return p
 raise AssertionError("no centroid")
stats=defaultdict(int);details=[]
def half(v):return 0 if v[1]>0 or v[1]==0 and v[0]>0 else 1
def acmp(x,y):
 q=half(x)-half(y)
 if q:return q
 z=x[0]*y[1]-x[1]*y[0]
 return (-1 if z>0 else 1)if z else 0
def arccontains(x,a,b):
 s=acmp(a,b);u=acmp(a,x);v=acmp(x,b)
 return (u<=0 and v<=0)if s<=0 else (u<=0 or v<=0)
def caphit(e,w,B,L):
 z=dot(e,w);return z>0 and 4*z*z>(4*L-B)*dot(w,w)
def grid(alpha):
 M=1;c2=F(3,4);ca=1-F(1,1)/(alpha*alpha)
 while True:
  j=isqrt(3*M*M//4)+2
  if F((j-1)**2,M*M)>c2 and F((j+1)**2,M*M)<ca:break
  M*=2
 return M,F(j,M)
def ray_round(num,den,M):
 if not num:return 0
 val=F(M*M)*num*num/den;k=isqrt(val.numerator//val.denominator)
 assert k*k<=val<(k+1)**2
 if 4*val>=(2*k+1)**2:k+=1
 assert max(F(0),F(2*k-1,2))**2<=val<=F(2*k+1,2)**2
 return k if num>0 else -k
def basis(q0,V,p):
 b=sub(q0,p);v2=dot(V,V);z=dot(b,V)
 U=tuple(v2*x-z*y for x,y in zip(b,V));u2=dot(U,U)
 return U,u2,v2
def qray(w,U,u2,V,v2,M):
 n=dot(w,w)
 return (ray_round(dot(w,V),n*v2,M),ray_round(dot(w,U),n*u2,M)if u2 else 0)
def det(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def hull(P):
 P=sorted(P)
 if len(P)<=1:return P
 def h(A):
  out=[]
  for p in A:
   while len(out)>=2 and det(out[-2],out[-1],p)<=0:out.pop()
   out.append(p)
  return out
 return h(P)[:-1]+h(P[::-1])[:-1]
def normals(H):
 if len(H)<=2:return []
 N=[]
 for i,p in enumerate(H):
  q=H[(i+1)%len(H)];v=(q[1]-p[1],p[0]-q[0]);N.append((v,i))
 N.sort(key=cmp_to_key(lambda a,b:acmp(a[0],b[0])))
 return N
def support(H,N,d):
 if len(H)<=2:return max(H,key=lambda p:dot(p,d))
 l,r=0,len(N)
 while l<r:
  m=(l+r)//2
  if acmp(N[m][0],d)<=0:l=m+1
  else:r=m
 i=N[l-1][1];return H[(i+1)%len(H)]
def build_quant(P,A,S,q0,V,M,depth=0):
 p=centroid(A,S);C=components(A,S,p);label={x:j for j,T in enumerate(C)for x in T};U,u2,v2=basis(q0,V,P[p])
 reps={};allr=[]
 for x in label:
  z=qray(sub(P[x],P[p]),U,u2,V,v2,M);assert all(-M<=a<=M for a in z)
  reps[z]=label[x];allr.append((z,label[x]))
 H=hull(reps);N=normals(H)
 if len(H)>2:assert all(det(H[i-2],H[i-1],H[i])>0 for i in range(len(H)))
 if len(H)>1:
  per=sum(abs(H[i][0]-H[i-1][0])+abs(H[i][1]-H[i-1][1])for i in range(len(H)))
  assert per<=8*M
 stats['nodes']+=1;stats['raw_directions']+=len(allr);stats['distinct_grid']+=len(reps);stats['hull_points']+=len(H);stats['max_node_hull']=max(stats['max_node_hull'],len(H));stats['max_grid']=max(stats['max_grid'],M)
 trueLines=[]
 for x,j in label.items():
  w=sub(P[x],P[p]);rr=fsqrt(dot(w,w));trueLines.append((dot(w,V)/rr,dot(w,sub(q0,P[p]))/rr,j))
 return (p,H,N,reps,[build_quant(P,A,T,q0,V,M,depth+1)for T in C],allr,label,trueLines)
def fsqrt(x):
 x=F(x);a,b=isqrt(x.numerator),isqrt(x.denominator)
 assert a*a==x.numerator and b*b==x.denominator
 return F(a,b)
def query(P,node,q0,V,t,coeff,alpha,M,tau):
 q=tuple(a+t*b for a,b in zip(q0,V));depth=0;B=None;best=None
 while node is not None:
  p,H,N,reps,C,allr,label,trueLines=node;L=d2(P[p],q);depth+=1
  if B is None or L<B:B=L;best=p
  if B==0 or not H:break
  U,u2,v2=basis(q0,V,P[p]);z=sub(q,P[p])
  v=(F(dot(z,V),1)/fsqrt(v2),F(dot(z,U),1)/fsqrt(u2)if u2 else F(0))
  x=support(H,N,v);s=dot(x,v)/M;assert s==max(dot(y,v)/M for y,j in allr)
  scores=[(a*t+b,j)for a,b,j in trueLines]
  true={j for v,j in scores if v>0 and v*v>L-B/(alpha*alpha)}
  broad={j for v,j in scores if v>0 and 4*v*v>3*L}
  assert len(broad)<=1 and true<=broad
  if s>0 and s*s>tau*tau*L:
   j=reps[x];assert broad=={j};assert true<= {j};node=C[j]
  else:assert not true;node=None
 A0=dot(V,V);NN=min(A0*t*t+b*t+c for b,c in coeff)
 assert B<=alpha*alpha*NN and depth<=len(P).bit_length()
 stats['queries']+=1;stats['gate_visits']+=depth;stats['max_depth']=max(stats['max_depth'],depth)
def test(P,E,q0,V,alpha,queries,tag):
 A=graph(len(P),E);M,tau=grid(alpha);z=build_quant(P,A,set(range(len(P))),q0,V,M)
 coeff=[(2*dot(sub(q0,x),V),d2(q0,x))for x in P]
 before=stats['gate_visits']
 for t in queries:query(P,z,q0,V,t,coeff,alpha,M,tau)
 details.append(dict(tag=tag,n=len(P),d=len(P[0]),alpha=str(alpha),M=M,tau=str(tau),queries=len(queries),root_hull=len(z[1]),gate_visits=stats['gate_visits']-before))
# Balanced true radial-arm trees in arbitrary ambient dimension. Query line coordinate0 offset along axis1.
for d in (3,8,32,64):
 for m in (4,12):
  P=[(0,)*d];E=set()
  for axis in range(d):
   a=0
   for i in range(1,m+1):
    b=len(P);P.append(tuple(100*i if j==axis else 0 for j in range(d)));E.add(ed(a,b));a=b
  assert centroid(graph(len(P),E),set(range(len(P))))==0
  q0=tuple(250 if i==1 else 0 for i in range(d));V=tuple(int(i==0)for i in range(d))
  for alpha in (F(21,10),F(9,4),F(3)):
   test(P,E,q0,V,alpha,[F(i*m*10,3)for i in range(-35,36)],'orthogonal arms')
# Many exact rational directions on a projected circle, plus high ray; genuine high-dimensional star.
def circle(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
for N in (32,64,128):
 d=N+3;P=[(F(0),)*d]
 for i in range(N):
  t=F(8*i-4*N,N);x,y=circle(t)
  P.append((F(5,13)*x,F(5,13)*y)+tuple(F(12,13)if j==i else F(0)for j in range(N+1)))
 P.append((F(1),)+(F(0),)*(d-1));E={(0,i)for i in range(1,len(P))}
 assert all(d2(P[i],P[j])>max(dot(P[i],P[i]),dot(P[j],P[j]))for i,j in combinations(range(1,len(P)),2))
 q0=(F(0),F(1,2))+(F(0),)*(d-2);V=(F(1),)+(F(0),)*(d-1)
 for alpha in (F(201,100),F(21,10),F(3)):
  test(P,E,q0,V,alpha,[F(i,19)for i in range(-40,41)],'many projected directions')
print(json.dumps(dict(stats=stats,details=details),indent=2,sort_keys=True))
