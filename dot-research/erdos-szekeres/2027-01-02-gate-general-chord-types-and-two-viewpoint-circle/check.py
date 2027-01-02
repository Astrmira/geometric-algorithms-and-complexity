from fractions import Fraction as F
from itertools import combinations,product
from math import comb,lcm
from random import Random
from collections import Counter
from pathlib import Path
import json,sys,time,hashlib
from legacy6 import T,TM,MASKS,B,pair_joint_table,cr
P=Path(__file__).resolve().parent

def circ(t):
 a,b=t.numerator,t.denominator;return(b*b-a*a,2*a*b,b*b+a*a)
def neg(x):return(-x[0],-x[1],x[2])
def det(a,b,c):
 x,y,z=a;u,v,w=b;r,s,t=c
 return x*(v*t-w*s)-y*(u*t-w*r)+z*(u*s-v*r)
def sgn(x):assert x;return 1 if x>0 else-1
def signs(H,p=(0,0,1)):return tuple(sgn(det(H[i],H[j],p))for i,j in combinations(range(len(H)),2))
def verify_H(H,ps):
 h=len(H)
 assert all(det(*A)>0 for A in combinations(H,3))
 for p in ps:assert all(det(H[i],H[(i+1)%h],p)>0 for i in range(h))
 for p in ps:assert all(det(a,b,p)for a,b in combinations(H,2))

def type_clauses(h):
 H=list(combinations(range(h),2));A=[z for z in H if (z[1]-z[0])not in(1,h-1)];K={x:i+1 for i,x in enumerate(A)};true=len(A)+1
 def ray(i,j):
  t=tuple(sorted((i,j)));s=1 if i<j else-1
  return s*(K[t]if t in K else(true if t[1]-t[0]==1 else-true))
 C=set()
 for i in range(h):
  J=[ray(i,(i+k)%h)for k in range(1,h)]
  for a,b in zip(J,J[1:]):
   Z={a,-b}
   if true in Z or any(-x in Z for x in Z):continue
   Z.discard(-true);C.add(tuple(sorted(Z)))
 return A,sorted(C)
def models(n,C):
 def walk(A):
  while True:
   changed=False
   for c in C:
    if any(A[abs(x)-1]==(1 if x>0 else-1)for x in c):continue
    Z=[x for x in c if not A[abs(x)-1]]
    if not Z:return
    if len(Z)==1:
     x=Z[0];A[abs(x)-1]=1 if x>0 else-1;changed=True
   if not changed:break
  if 0 not in A:yield tuple(A);return
  i=A.index(0)
  for z in(-1,1):B=A.copy();B[i]=z;yield from walk(B)
 yield from walk([0]*n)
def mask_permissions(H,N):
 h=len(H);O=N+[neg(t)for t in N];assert len(set(O))==2*h;actual=set()
 for v,w in zip(O,O[1:]+O[:1]):
  x=v[0]*w[2]+w[0]*v[2];y=v[1]*w[2]+w[1]*v[2];assert(x,y)!=(0,0)
  U=frozenset(i for i,p in enumerate(H)if x*p[1]-y*p[0]<0);assert all(x*p[1]-y*p[0]for p in H);actual.add(U)
 expected=set();P0=(0,0,1)
 for a in range(h):
  for r in range(1,h):
   b=(a+r)%h
   if r<h-1 and det(H[a],H[(b+1)%h],P0)>=0:continue
   if r>1 and det(H[(a+1)%h],H[b],P0)<=0:continue
   expected.add(frozenset((a+k)%h for k in range(1,r+1)))
 assert actual==expected and len(actual)==2*h
 return len(actual),h*(h-1)
def single(h):
 A,C=type_clauses(h);D=set(models(len(A),C));assert len(D)==2**(h-1)-h
 I=list(combinations(range(h),2));J=[I.index(t)for t in A];V=set();per=0;arc=0;tri=0;allow=Counter()
 for m in range(1,h-1):
  for W in combinations(range(h-1),m):
   W=set(W)
   if W==set(range(m)):continue
   U=iter(range(1,m+1));R=iter(range(m+1,h));L=[next(U)if k in W else next(R)for k in range(h-1)]
   N=[circ(F(0))]+[circ(F(k,h+1))for k in range(1,h)];H=[None]*h;H[0]=N[0]
   for i,j in enumerate(L,1):H[j]=N[i]if j<=m else neg(N[i])
   verify_H(H,[(0,0,1)]);tri+=comb(h,3)+comb(h,2);Z=signs(H);V.add(tuple(Z[j]for j in J));p0,p1=mask_permissions(H,N);per+=p0;arc+=p1
   for a in range(h):
    for r in range(1,h):
     b=(a+r)%h
     if r<h-1 and det(H[a],H[(b+1)%h],(0,0,1))>=0:continue
     if r>1 and det(H[(a+1)%h],H[b],(0,0,1))<=0:continue
     allow[a,r]+=1
 assert V==D and all(allow[a,r]==comb(h,r)-2 for a in range(h)for r in range(1,h))
 return {'h':h,'variables':len(A),'row_clauses':len(C),'types':len(D),'actual_triangle_checks':tri,'actual_mask_cells':per,'arc_permissions_checked':arc,'allowed_per_size':[allow[0,r]for r in range(1,h)],'row_clause_literals':C if h==6 else None,'active_chords':A if h==6 else None}

def words(h,r):
 A=[]
 for W in combinations(range(h),r):
  W=set(W);w=tuple(int(k in W)for k in range(h));
  if w in((0,)*(h-r)+(1,)*r,(1,)*r+(0,)*(h-r)):continue
  L=[];n=0
  for x in w:
   if not x:L.append(n)
   n+=x
  A.append((w,tuple(L)))
 return A

def construct(a,b,r):
 # a,b are counts of preceding R in the p and q shuffles, of length l.
 l=len(a);h=l+r;assert len(b)==l and all(x<=y for x,y in zip(a,b));assert all(0<=x<=r for x in a+b)
 E=[];S=[]
 for gap in range(r+1):
  E.extend((0,i)for i,x in enumerate(a)if x==gap);E.extend((1,i)for i,x in enumerate(b)if x==gap)
  S.extend((0,i)for i,x in enumerate(a)if x==gap);S.extend((1,i)for i,x in enumerate(b)if x==gap)
  if gap<r:S.append((2,gap))
 ID={x:i for i,x in enumerate(E)};t=[]
 for i in range(l):
  k=sum(ID[1,j]<ID[0,i]for j in range(i));assert all(ID[1,j]<ID[0,i]for j in range(k))and all(ID[1,j]>ID[0,i]for j in range(k,i))
  lo=max(t[-1]if t else F(0),2*t[k-1]if k else F(0));up=2*t[k]if k<i else None
  if up is None:u=lo+1
  else:assert lo<up;u=(lo+up)/2
  t.append(u)
 V={(j,i):(2 if j else 1)*t[i]for j,i in E};assert all(V[u]<V[v]for u,v in zip(E,E[1:]))
 s=[None]*r;Q=[];lo=F(0)
 for u in S+[(-1,-1)]:
  if u[0]==2:Q.append(u[1]);continue
  hi=V[u]if u in V else lo+1
  for k,j in enumerate(Q,1):s[j]=lo+(hi-lo)*F(k,len(Q)+1)
  Q=[];lo=hi
 assert all(x>0 for x in s)and all(x<y for x,y in zip(s,s[1:]));V.update({(2,j):z for j,z in enumerate(s)});assert all(V[u]<V[v]for u,v in zip(S,S[1:]))
 H=[circ(x)for x in t]+[circ(-1/x)for x in s];P=(0,0,1);Q=(1,0,3)
 verify_H(H,[P,Q]);assert all(det(P,Q,z)!=0 for z in H)
 for z,p in [(a,P),(b,Q)]:
  L0=sorted(range(h),key=lambda i:F(H[i][0]*p[2]-p[0]*H[i][2],H[i][1]*p[2]),reverse=True)
  A=[sum(j>=l for j in L0[:L0.index(i)])for i in range(l)];assert tuple(A)==z
  assert [i for i in L0 if i<l]==list(range(l)) and [i for i in L0 if i>=l]==list(range(l,h))
 return H,P,Q

def pair_counts(h,r,rng,do_all):
 A=words(h,r);N=len(A);assert N==comb(h,r)-2;C=comb(h,r);expected=C*C-comb(h,r-1)*comb(h,r+1)-2*C+1
 pairs=[];count=0
 for _,a in A:
  for _,b in A:
   if all(x<=y for x,y in zip(a,b)):
    count+=1
    if do_all:pairs.append((a,b))
    elif len(pairs)<60:pairs.append((a,b))
    else:
     k=rng.randrange(count)
     if k<60:pairs[k]=(a,b)
 assert count==expected;checks=0;mx=0
 for a,b in pairs:
  H,p,q=construct(a,b,r);checks+=comb(h,3)+2*comb(h,2)+h+2*h;mx=max(mx,max(abs(v).bit_length()for x in H for v in x))
 return {'h':h,'r':r,'types':N,'pairs':count,'actual_rational_pairs':len(pairs),'triangle_checks':checks,'max_coordinate_bits':mx}

def legacy():
 H0=list(combinations(range(6),2));D={tuple(cr(h[i],h[j])for i,j in H0):k for k,(_,_,h)in enumerate(T)};J=pair_joint_table();V=set();N=[]
 for t,(a,b)in enumerate(MASKS):
  R=list(range(a+1,b+1));L=[(b+1+i)%6 for i in range(6-len(R))];r=len(R);C=0
  W=words(6,r)
  for _,x in W:
   for _,y in W:
    if not all(u<=v for u,v in zip(x,y)):continue
    H,p,q=construct(x,y,r);Z=[None]*6
    for j,v in enumerate(L+R):Z[v]=H[j]
    m,n=D[signs(Z,p)],D[signs(Z,q)];assert t in TM[m]and t in TM[n]
    V.add((m,n,t));C+=1
  N.append(C)
 assert V==J and sum(N)==712
 return {'local_pairs':len(V),'per_mask':N,'fixed_p':[0,0,1],'fixed_q':[1,0,3]}

def fixed(h,rng):
 def cross(a,b):return a[0]*b[1]-a[1]*b[0]
 def sub(a,b):return a[0]-b[0],a[1]-b[1]
 while True:
  X=sorted(rng.sample(range(-10**6,10**6),h));H=[(x,x*x)for x in X];V=set()
  for i,j,k,l in combinations(range(h),4):
   a,b,c,d=H[i],H[k],H[j],H[l];u,v=sub(b,a),sub(d,c);t=F(cross(sub(c,a),v),cross(u,v));assert 0<t<1
   V.add(tuple(a[z]+t*u[z]for z in range(2)))
  if len(V)==comb(h,4):break
 return {'h':h,'vertices':H,'distinct_crossings':len(V),'generic_cells':1+h*(h-3)//2+len(V),'universal_types':2**(h-1)-h}
if __name__=='__main__':
 rng=Random(617121);S=[];R=[];G=[];t=time.monotonic()
 for h in range(3,13):
  S.append(single(h));G.append(fixed(h,rng));print('single/fixed',h,S[-1]['types'],G[-1]['generic_cells'],flush=True)
 for h in range(3,13):
  for r in range(1,h):R.append(pair_counts(h,r,rng,h<=8))
  print('pair h',h,'actual',sum(z['actual_rational_pairs']for z in R if z['h']==h),'total counted',sum(z['pairs']for z in R if z['h']==h),flush=True)
 L=legacy();tot={k:sum(z[k]for z in R)for k in('pairs','actual_rational_pairs','triangle_checks')};O={'single':S,'pair_cases':R,'fixed_generic':G,'legacy6':L,'pair_totals':tot}
 f=P/'result.json'
 if '--make'in sys.argv:f.write_text(json.dumps(O,separators=(',',':'))+'\n')
 else:assert json.loads(f.read_text())==json.loads(json.dumps(O))
 if (P/'manifest.json').exists():
  M=json.loads((P/'manifest.json').read_text());assert all((P/k).stat().st_size==v['bytes']and hashlib.sha256((P/k).read_bytes()).hexdigest()==v['sha256']for k,v in M['files'].items())
 print('MATCH any-h type domains and rational two-viewpoint circle constructions',tot,L,'seconds',time.monotonic()-t,flush=True)
