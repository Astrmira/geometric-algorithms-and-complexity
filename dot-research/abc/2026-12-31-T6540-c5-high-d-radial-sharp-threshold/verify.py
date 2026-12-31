"""Dimension-independent true simplex-ray lower stocks, strict literal finite R palette."""
from fractions import Fraction as F
import itertools as it,json
C=it.combinations
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def model(r,ap):
 V=[[r*int(i==j)-1 for j in range(r)]for i in range(r)]
 K=dot(V[0],V[0]);assert K==r*(r-1)
 assert all(sum(v[j]for v in V)==0 for j in range(r))
 A=([[1,2]for _ in range(r-1)]+[[1,2,3]])if ap else ([[2,3]for _ in range(r-1)]+[[1,2,3,4]])
 P=[[t*x for x in v]for v,a in zip(V,A)for t in a]+([[0]*r]if ap else [])
 n=len(P);assert n==2*r+2 and len(set(map(tuple,P)))==n
 return V,K,A,P
def literal(V,K,A,P,Q,R,ap):
 # Construct positive slopes and adjust one empty ray, directly at specified R.
 if ap and ((len(P)-1 in Q)!=(R<0)):return None
 g=[];s=[];p=0;empty=[]
 for j,a in enumerate(A):
  f=[F(t)+R/t for t in a];assert min(f)>0
  I=[i for i in range(len(a))if p+i in Q];J=[i for i in range(len(a))if p+i not in Q];p+=len(a)
  l=max([f[i]for i in I],default=None);u=min([f[i]for i in J],default=None)
  if l is not None and u is not None and l>=u:return None
  if not I:empty.append(j);s.append(u/2)
  elif u is None:s.append(l+1)
  else:s.append((l+u)/2)
 assert empty
 s[empty[0]]-=sum(s);assert sum(s)==0
 r=len(V);c=[F(r-1,2*r)*sum(s[i]*V[i][j]for i in range(r))for j in range(r)]
 assert [2*dot(c,v)/K for v in V]==s and sum(c)==0
 r2=dot(c,c)-K*R;assert r2>0
 assert all((r2-sum((a-b)**2 for a,b in zip(c,x)))*(1 if i in Q else -1)>0 for i,x in enumerate(P))
 return {'R':str(R),'c':list(map(str,c)),'r2':str(r2)}
def interval(A,Q,ap,n):
 lo=F(0);hi=None;p=0
 if ap and n-1 in Q:lo=None;hi=F(0)
 for a in A:
  I=[j for j in range(len(a))if p+j in Q];p+=len(a)
  if not I:continue
  i,j=I[0],I[-1]
  if len(I)!=j-i+1:return False
  if i:lo=max(lo or 0,a[i-1]*a[j])
  if j+1<len(a):hi=min(hi if hi is not None else a[i]*a[j+1],a[i]*a[j+1])
 return lo is None or hi is None or lo<hi
def one(r,ap):
 V,K,A,P=model(r,ap);n=len(P)
 # Finite physical score palette, chosen independently from the exact scalar-interval oracle.
 R=[F(-1,2),F(1),F(3),F(4),F(7),F(9),F(13),F(5,2)] if ap else [F(1),F(4),F(7),F(9),F(13)]
 T={};possible=0
 for Q in C(range(n),3):
  b=interval(A,Q,ap,n);possible+=b
  w=next((w for R0 in R if (w:=literal(V,K,A,P,Q,R0,ap))is not None),None)
  if w is not None:assert b;T[Q]=w
 # This is deliberately stronger than existence of an abstract compatible cover: every five
 # contains a true 3D-or-higher dimensional ball trace with a literal rational checked center.
 hits=0;hist={}
 for S in C(range(n),5):
  k=sum(Q in T for Q in C(S,3));assert k>0
  hits+=1;hist[k]=hist.get(k,0)+1
 assert hits
 return dict(rays=r,dimension=r-1,apex=ap,N=n,unitless_radii=A,coordinate_vectors=V,physical_palette=list(map(str,R)),exact_interval_trace_count=possible,palette_actual_trace_count=len(T),literal_distance_checks=len(T)*n,every_five_covered=hits,five_cover_hist=hist,ball_witnesses=[{'triple':list(Q),**w}for Q,w in T.items()])
def main():
 out=[]
 for r in (5,6,7,8,10,12):
  for ap in (0,1):
   z=one(r,ap);out.append(z)
   print(r,ap,z['N'],z['exact_interval_trace_count'],z['palette_actual_trace_count'],z['every_five_covered'],z['literal_distance_checks'],flush=True)
 with open('replay.json','w')as f:json.dump(out,f,indent=2,sort_keys=True)
if __name__=='__main__':main()
