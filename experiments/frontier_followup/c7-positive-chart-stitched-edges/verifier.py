from fractions import Fraction as F
from itertools import combinations
import json,sys
R=json.load(open(sys.argv[1]));P=[tuple(map(int,p))for p in R['P']];assert len(P)==135
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def d2(a,b):return dot(sub(a,b),sub(a,b))
def det(x):
 (a,b,c),(d,e,f),(g,h,i)=x;return a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g)
anchors=(0,26,108,134);E=[sub(P[i],P[anchors[0]])for i in anchors[1:]];V=det(E);assert V
O4=tuple(sum(P[i][j]for i in anchors)for j in range(3));X=[tuple(4*x-o for x,o in zip(p,O4))for p in P]
A=[]
for p in P:
 x=sub(p,P[anchors[0]]);q=[F(det(E[:j]+[x]+E[j+1:]),V)for j in range(3)];c=[1-sum(q)]+q
 assert all(sum(a*P[i][j]for a,i in zip(c,anchors))==p[j]for j in range(3))
 A.append(tuple(c[j]-c[3]for j in range(3)))
chosen=(0,26,53,55,56,57,58,59,62,64,71,73,79,80,82,83,105,107,108,109,134)
def vertex(U):
 M=[A[i]for i in U];d=det(M)
 if not d:return None
 return tuple(det([tuple(-1 if j==k else a for j,a in enumerate(r))for r in M])/d for k in range(3))
vs=sorted({b for T in combinations(chosen,3)if (b:=vertex(T))is not None and all(1+dot(A[i],b)>=0 for i in chosen)})
assert len(vs)==36 and all(1+dot(a,b)>=0 for a in A for b in vs)

def cdata(S,T,sg):
 v=[P[i]for i in S];c=[]
 for j in range(5):
  q=v[:j]+v[j+1:];c.append((-1)**j*det([sub(b,q[0])for b in q[1:]]))
 if ((c[0]>0)!=(S[0]in T))==(sg>0):c=[-x for x in c]
 assert all(q and (q>0)==((i in T)==(sg>0))for i,q in zip(S,c))
 assert sum(c)==0 and all(sum(z*P[i][h]for i,z in zip(S,c))==0 for h in range(3))
 return tuple(q*dot(X[i],X[i])for i,q in zip(S,c))

from math import comb
A1=[sum(map(abs,a))for a in A]
def poly_mul(a,b):
 c=[0]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):c[i+j]+=x*y
 return c
def exact_tube(ca,cb,S,beta):
 seg={i:(1+dot(A[i],ca),1+dot(A[i],cb)) for i in S}
 pole=[i for i in S if seg[i]==(0,0)]
 assert max(map(abs,ca))<4 and max(map(abs,cb))<4
 if pole:
  if any(z<0 and i in pole for i,z in zip(S,beta)):return None
  z=sum(q/A1[i]for i,q in zip(S,beta)if i in pole)
  if z<=0:return None
  neg={i:-q for i,q in zip(S,beta)if q<0}
  low={i:min(seg[i])for i in neg}
  if any(x<=0 for x in low.values()):return None
  L=sum(2*q/low[i]for i,q in neg.items())
  return next(k for k in range(1,260)if all(F(1,2**k)*A1[i]<low[i]/2 for i in neg)and F(1,2**k)*L < z)
 low={i:min(seg[i])for i in S}
 if any(x<=0 for x in low.values()):return None
 dif={i:(a,b-a)for i,(a,b)in seg.items()}
 po=[0]*len(S)
 for i,z in zip(S,beta):
  arr=[1]
  for j in S:
   if i!=j:arr=poly_mul(arr,dif[j])
  for h,q in enumerate(arr):po[h]+=z*q
 n=len(po)-1
 m=min(sum(po[j]*F(comb(k,j),comb(n,j))for j in range(k+1))for k in range(n+1))
 if m<=0:return None
 for i in S:m/=max(seg[i])
 L=2*sum(abs(q)*A1[i]/low[i]**2 for i,q in zip(S,beta))
 return next(k for k in range(1,500)if all(F(1,2**k)*A1[i]<low[i]/2 for i in S)and F(1,2**k)*L<m)
def part(v,w,t):return tuple(a+t*(b-a)for a,b in zip(v,w))
def convex(T,U):
 i,j,k=U;assert i in T and j not in T and k not in T
 x=sub(P[i],P[j]);y=sub(P[k],P[j]);h=next(h for h,v in enumerate(y)if v)
 t=F(x[h],y[h]);assert 0<t<1 and all(a==t*b for a,b in zip(x,y))
def old(T,c):
 c=[F(x,c[-1])for x in c[:3]]
 d=[d2(p,c)for p in P]
 assert max(d[i]for i in T)<min(d[i]for i in range(135)if i not in T)
def radius(v,w,a,b,T,S,U,f):
 ca,cb=part(v,w,a),part(v,w,b)
 r=exact_tube(ca,cb,S,cdata(S,T,1))
 if f=='signed':
  s=exact_tube(ca,cb,U,cdata(U,T,-1))
 else:
  convex(T,U);s=0
 return None if r is None or s is None else max(r,s)
from collections import defaultdict
from math import factorial
def poly3mul(U,a):
 V=defaultdict(F)
 for k,z in U.items():
  for i,x in enumerate(a):
   j=list(k);j[i]+=1;V[tuple(j)]+=z*x
 return V
def tritube(Q,S,beta):
 w={i:[1+dot(A[i],v)for v in Q]for i in S}
 pole=[i for i in S if not any(w[i])]
 if pole:
  if any(q<0 and i in pole for i,q in zip(S,beta)):return None
  z=sum(q/A1[i]for i,q in zip(S,beta)if i in pole)
  if z<=0:return None
  neg={i:-q for i,q in zip(S,beta)if q<0};low={i:min(w[i])for i in neg}
  if any(x<=0 for x in low.values()):return None
  L=sum(2*q/low[i]for i,q in neg.items())
  return next(k for k in range(1,500)if all(F(1,2**k)*A1[i]<low[i]/2 for i in neg)and F(1,2**k)*L < z)
 low={i:min(w[i])for i in S}
 if any(x<=0 for x in low.values()):return None
 po=defaultdict(F)
 for i,q in zip(S,beta):
  a={(0,0,0):q}
  for j in S:
   if j!=i:a=poly3mul(a,w[j])
  for h,c in a.items():po[h]+=c
 n=len(S)-1
 m=min(q*F(factorial(a)*factorial(b)*factorial(c),factorial(n))for (a,b,c),q in po.items())
 if m<=0:return None
 for i in S:m/=max(w[i])
 L=2*sum(abs(q)*A1[i]/low[i]**2 for i,q in zip(S,beta))
 return next(k for k in range(1,500)if all(F(1,2**k)*A1[i]<low[i]/2 for i in S)and F(1,2**k)*L<m)
def triradius(Q,T,S,U,f):
 r=tritube(Q,S,cdata(S,T,1))
 if f=='signed':s=tritube(Q,U,cdata(U,T,-1))
 else:convex(T,U);s=0
 return None if r is None or s is None else max(r,s)
def allradius(Z,T,S,U,f):
 hi=0
 for Q in combinations(Z,3):
  r=triradius(Q,T,S,U,f)
  if r is None:return None
  hi=max(hi,r)
 return hi
fac=json.load(open(sys.argv[2]))
fi=set()
for p,T,S,U,f,r,c in fac:
 old(T,list(map(int,c)));Z=[v for v in vs if 1+dot(A[p],v)==0]
 assert len(Z)>=3 and allradius(Z,T,S,U,f)==r
 fi.add(p)
corners=[p for p in chosen if sum(1+dot(A[p],z)==0 for z in vs)>=3]
edges={(p,q)for p,q in combinations(corners,2)if sum(1+dot(A[p],z)==1+dot(A[q],z)==0 for z in vs)==2}
prior_edges={e for e in edges if set(e)&fi};assert len(prior_edges)==46
Q=json.load(open('STITCHED.json'));additional=set()
for p,q,j,k,W in Q:
 assert (p,q)in edges and (p,q)not in prior_edges
 v,w=vs[j],vs[k];assert [z for z in vs if 1+dot(A[p],z)==1+dot(A[q],z)==0]==[v,w]
 last=F(0)
 for a,b,T,S,U,f,r,c in W:
  old(T,list(map(int,c)));a,b=F(a),F(b);assert last==a<b;last=b
  y,z=part(v,w,a),part(v,w,b)
  Rr=triradius([y,y,z],T,S,U,f)
  assert Rr is not None and Rr<=r
 assert last==1
 additional.add((p,q));print('whole stitched edge',p,q,'pieces',len(W),'radius 2^-'+str(max(u[-2]for u in W)))
assert len(additional)==4
print('whole edges certified',len(prior_edges|additional),'of',len(edges),'remaining',sorted(edges-prior_edges-additional))
