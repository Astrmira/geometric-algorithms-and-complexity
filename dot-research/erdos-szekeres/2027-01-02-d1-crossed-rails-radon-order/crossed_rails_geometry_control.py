#!/usr/bin/env python3
import itertools,random,collections,json
R=random.Random(202701012324)
P0=[(0,400),(100,500),(300,600),(500,0),(600,100),(800,399),(1425,1275)]
P1=[(0,400),(100,500),(300,600),(495,20),(500,0),(595,110),(600,100),(800,399),(1425,1275)]
def o(P,i,j,k):
 a,b=P[i];c,d=P[j];e,f=P[k]
 return (c-a)*(f-b)-(d-b)*(e-a)
def cup(P):
 n=len(P);L={}
 for j in range(n):
  for i in range(j):L[i,j]=max([1]+[L[h,i]+1 for h in range(i) if o(P,h,i,j)>0])
 return max(L.values())
def hull(P):
 def d(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
 A=[];B=[]
 for p in sorted(P):
  while len(A)>1 and d(A[-2],A[-1],p)<=0:A.pop()
  A.append(p)
 for p in sorted(P,reverse=True):
  while len(B)>1 and d(B[-2],B[-1],p)<=0:B.pop()
  B.append(p)
 return A[:-1]+B[:-1]
def analyze(P):
 n=len(P)
 if len({x for x,y in P})!=n or len({y for x,y in P})!=n or any(not o(P,*t) for t in itertools.combinations(range(n),3)):return
 C={(i,j) for i,j in itertools.combinations(range(n),2) if P[i][1]>P[j][1]}
 if any((i,j) in C and (j,k) in C and o(P,i,j,k)>0 for i,j,k in itertools.combinations(range(n),3)):return
 dep=[1]*n
 for j in range(n):dep[j]=max([1]+[dep[i]+1 for i in range(j) if (i,j) in C])
 if max(dep)>3:return
 U={};H={}
 for j in reversed(range(n)):
  for i in range(j):
   if (i,j) in C:continue
   U[i,j]=max([1]+[U[j,k]+1 for k in range(j+1,n) if (j,k) in U and o(P,i,j,k)>0])
   H[i,j]=max([1]+[H[j,k]+1 for k in range(j+1,n) if (j,k) in H and o(P,i,j,k)<0])
 S=[];V=[];M=[];W=[]
 for p in range(n):
  inc=any(j==p for i,j in C);out=any(i==p for i,j in C)
  (M if inc and out else S if out else V if inc else W).append(p)
 O=[set() for p in P]
 for i,j in U:
  O[i]|=set(itertools.product(range(1,U[i,j]+1),range(1,H[i,j]+1)))
 width=[max([0]+[u for u,c in q]) for q in O];height=[max([0]+[c for u,c in q]) for q in O]
 return C,U,H,S,V,M,W,O,width,height,max(dep)
stats=collections.Counter();samples=[]
for it in range(50002):
 if it<2:P=[P0,P1][it]
 else:
  n=R.randrange(5,14);P=list(zip(sorted(R.sample(range(-2000,2001),n)),R.sample(range(-2000,2001),n)))
 z=analyze(P)
 if z is None:continue
 C,U,H,S,V,M,W,O,width,height,h=z;n=len(P);stats['stocks']+=1
 rails=[(s,v) for s in S for v in V if (s,v) in C]
 for (q,r),u in U.items():
  c=H[q,r]
  for p in range(q):
   if (p,q) not in U:continue
   if height[p]<=c:assert o(P,p,q,r)>0;stats['radon_upper']+=1
   if width[p]<=u:assert o(P,p,q,r)<0;stats['radon_lower']+=1
 cut={}
 for (s,v),(s2,v2) in itertools.combinations(rails,2):
  if s==s2 or v==v2:continue
  cross=o(P,s,v,s2)*o(P,s,v,v2)<0 and o(P,s2,v2,s)*o(P,s2,v2,v)<0
  assert cross==((s<s2)!=(v<v2));stats['rail_pairs']+=1
  if not cross:continue
  if s>s2:s,v,s2,v2=s2,v2,s,v
  assert s<s2<v2<v and (s,v2) in C and (s2,v) in C;stats['crossed_rails']+=1
  if O[s]==O[v] and O[s2]==O[v2]:stats['crossed_equal_type']+=1
  M0=[m for m in M if (s,m) in C and (m,v) in C];M1=[m for m in M if (s2,m) in C and (m,v2) in C]
  for m in M0:
   a=(s2,m) in C;b=(m,v2) in C;assert a or b;stats['single_M']+=1
   R0=cut.setdefault((s,m,v),[[],[],[],[]])
   if not b:R0[0].append((s2,v2));assert P[m][0]>P[v2][0]
   if not a:R0[1].append((s2,v2));assert P[m][0]<P[s2][0]
  for m in M1:
   a=(s,m) in C;b=(m,v) in C;assert a or b;stats['single_M']+=1
   R0=cut.setdefault((s2,m,v2),[[],[],[],[]])
   if not a:R0[2].append((s,v));assert P[m][1]>P[s][1]
   if not b:R0[3].append((s,v));assert P[m][1]<P[v][1]
  for m,k in itertools.product(M0,M1):
   if m==k:continue
   assert (min(m,k),max(m,k)) in U
   if m<k:assert (m,v2) in C and (k,v) in C
   else:assert (s2,m) in C and (s,k) in C
   stats['double_M']+=1
  for q in range(v+1,n):
   if all((p,q) in U for p in (s,v,s2,v2)):
    stats['common_B_successor']+=1
    h0=max(height[s],height[v]);h1=max(height[s2],height[v2]);w0=max(width[s],width[v]);w1=max(width[s2],width[v2]);assert (w1,h0) not in O[q] and (w0,h1) not in O[q]
 for m,(xl,xh,yl,yh) in cut.items():
  for L,Hh in [(xl,xh),(yl,yh)]:
   for (s,v),(s2,v2) in itertools.product(L,Hh):
    assert s<s2 and v<v2;stats['multi_cut']+=1
 if it<2:
  a,b=cup(P),cup(sorted((y,x) for x,y in P));chi=max(len(Q) for k in range(2,n+1) for Q in itertools.combinations(P,k) if len(hull(Q))==k)
  assert a==b==3 and chi==6 and h==it+2
  i0,i1,i2,i3=(0,1,3,4) if it==0 else (0,1,4,6)
  assert O[i0]==O[i3]=={(1,1),(1,2)} and O[i1]==O[i2]=={(1,1),(2,1)}
  if it==1:assert O[5]==O[i0] and O[3]==O[i1] and (3,5) in U
  samples.append(dict(P=P,a=a,b=b,chi=chi,h=h,types=[sorted(x) for x in O],rank_edges=[(i,j,U[i,j],H[i,j]) for i,j in U],C=sorted(C),minimum_abs_det=min(abs(o(P,*t)) for t in itertools.combinations(range(n),3))))
print(json.dumps(dict(stats=stats,explicit=samples),indent=2))
