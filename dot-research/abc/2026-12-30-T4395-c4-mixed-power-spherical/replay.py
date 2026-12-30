
from fractions import Fraction as Q
from random import Random
from math import floor
from itertools import product
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def add(x,y):return [a+b for a,b in zip(x,y)]
def sub(x,y):return [a-b for a,b in zip(x,y)]
def mul(c,x):return [c*a for a in x]
def norm2(x):return dot(x,x)
def norm1(x):return sum(map(abs,x))
def H(v,x):return sub(x,mul(2*dot(v,x)/dot(v,v),v))
def R(x,V,W):return H(W,H(V,x))
def RT(x,V,W):return H(V,H(W,x))
def sph(t):
 s=norm2(t);return [(1-s)/(1+s)]+[2*x/(1+s) for x in t]
def powerI(x,r,B=120):
 assert x>=0 and r>=0
 r=Q(r)
 if r.denominator==1:return (x**r.numerator,)*2
 m,n=r.numerator,r.denominator
 N=x.numerator**m << (B*n);D=x.denominator**m
 hi=1<<max(1,(N.bit_length()-D.bit_length()+n)//n+2)
 while hi**n*D<=N:hi*=2
 lo=0
 while hi-lo>1:
  mid=(lo+hi)//2
  if mid**n*D<=N:lo=mid
  else:hi=mid
 assert lo**n*D<=N<hi**n*D
 return Q(lo,1<<B),Q(lo if lo**n*D==N else hi,1<<B)

def scores(x,A,P):
 lo=hi=Q(0);box=Q(0)
 for v,a,p in zip(x,A,P):
  if p:
   l,h=powerI(abs(v/a),p);lo+=l;hi+=h
  else:box=max(box,abs(v/a))
 return max(box,lo),max(box,hi)
def shape(A,P):
 d=len(A);a=max(A);s=min(Q(1),a);T=max([a/p for a,p in zip(A,P) if p]+[Q(0)])
 W=max(Q(1),T)
 r=[min(s,a/powerI(W,1/p)[1])/(1000*d*d) if p else min(s,a)/(1000*d*d) for a,p in zip(A,P)]
 # For W=1 integer-root bracket is exact; for W>1 the anchor
 # still has a_i/W^(1/p)>1 except the exact p_i=1 case.
 assert max(r)==s/(1000*d*d)
 return s,T,W,r
def erode(x,A,P,r):
 d=len(A);lowhi=[powerI(abs(v/a),p) if p else (Q(0),Q(0)) for v,a,p in zip(x,A,P)]
 ee=sum(powerI(v/a,p)[1] for v,a,p in zip(r,A,P) if p)
 # A directed rational upper for the actually needed extra budget.
 assert ee<Q(1,4*d)
 y=x[:];J=-1
 if sum(h for l,h in lowhi)>1-ee:
  J=max(range(d),key=lambda j:lowhi[j][0])
  assert P[J] and lowhi[J][0]>=Q(1,3*d)
  target=lowhi[J][0]-ee-Q(1,2**80)
  assert target>0
  z=powerI(target,1/P[J])[0]
  y[J]=(1 if x[J]>=0 else -1)*A[J]*z
  assert abs(y[J])<=abs(x[J])
 z=[(max(Q(0),abs(t)-w) if t>=0 else -max(Q(0),abs(t)-w)) for t,w in zip(y,r)]
 # Max corner magnitude suffices for every unconditional coordinate.
 assert scores([abs(t)+w for t,w in zip(z,r)],A,P)[1]<=1
 return z,J
# Recursive fixed coordinate-plane grid stabbing, on rational affine ellipsoid frame.
# The recursion's delta and mesh depend only on dimension, deterministic K, and axes.
rec_count=0;gram_checks=0
def rec(c,cols,l,free,s,K=1):
 global rec_count,gram_checks
 m=len(cols);w=cols[0];h=l[0]/(8*m)
 if m==1:
  j=free[0];x=floor(c[j]/h+Q(1,2))*h
  z=c[:];z[j]=x
  assert abs(x-c[j])<l[0]*abs(w[j]);rec_count+=1
  return z
 j=max(free,key=lambda i:abs(w[i]));assert w[j] and m*w[j]**2>=norm2(w)>=1
 c0=c[:];lo=c[j]-abs(w[j])*l[0]/4;hi=c[j]+abs(w[j])*l[0]/4
 plane=(floor(lo/h)+1)*h;assert lo<plane<hi
 t=(plane-c[j])/w[j];assert abs(t)<l[0]/4
 c1=add(c,mul(t,w));assert c1[j]==plane
 col2=[sub(v,mul(v[j]/w[j],w)) for v in cols[1:]]
 assert all(x[j]==0 for x in col2)
 # Check the expanding Gram property by rational LDL of (Gram - I), allowing zero pivots.
 def psd(A):
  A=[row[:] for row in A];n=len(A)
  for i in range(n):
   p=A[i][i];assert p>=0
   if p==0:
    assert all(A[i][j]==0 for j in range(i+1,n));continue
   for j in range(i+1,n):
    for k in range(i+1,n):A[j][k]-=A[j][i]*A[i][k]/p
  return True
 G=[[dot(u,v)-(1 if i==j else 0) for j,v in enumerate(col2)] for i,u in enumerate(col2)]
 assert psd(G);gram_checks+=1
 delta=Q(1,8*m*K);K1=K*(1+m*K)
 # operator norm upper via Frobenius norm; theoretical bound K1 may be huge
 assert psd([[(K1*K1 if i==j else 0)-dot(u,v) for j,v in enumerate(col2)] for i,u in enumerate(col2)])
 z=rec(c1,col2,[delta*v for v in l[1:]],[i for i in free if i!=j],s,K1)
 assert z[j]==plane;rec_count+=1
 return z

rng=Random(82031);banks=crops=hits=anchors=nonmajor=boxaxes=0
for d in (2,3,4,5,6):
 for A0 in ([Q(1,3),Q(1,17),Q(1,101),Q(1,1000),Q(1,10000),Q(1,100000)],
             [Q(1),Q(1,2),Q(1,3),Q(1,100),Q(1,1000),Q(1,10000)],
             [Q(100),Q(20),Q(1),Q(1,10),Q(1,100),Q(1,1000)],
             [Q(10000),Q(1000),Q(2),Q(1,10),Q(1,100),Q(1,1000)]):
  A=A0[:d]
  for P0 in ([Q(128),Q(1),Q(3,2),Q(4),Q(0),Q(8)],
             [Q(0),Q(2),Q(1),Q(0),Q(2),Q(1)],
             [Q(1),Q(16),Q(3),Q(5,4),Q(2),Q(0)],
             [Q(3,2),Q(5,4),Q(7,2),Q(1),Q(4),Q(2)]):
   P=P0[:d]
   s,T,W,rr=shape(A,P)
   if T>1:
    J=max((i for i in range(d) if P[i]),key=lambda i:A[i]/P[i]);anchors+=1;nonmajor+=J!=0
   boxaxes+=sum(not p for p in P)
   cases=[[Q(0)]*d]
   for i in range(d):
    z=[Q(0)]*d;z[i]=A[i];cases.append(z)
   for _ in range(2):
    x=[Q(rng.randint(-10,10),10)*A[i] for i in range(d)]
    while scores(x,A,P)[1]>1:x=mul(Q(1,2),x)
    cases.append(x)
   for x in cases:
    z0,J=erode(x,A,P,rr);assert norm2(sub(x,z0))<(s/Q(20))**2;crops+=1
    V=[Q(rng.randint(-7,7)) for _ in range(d)];V2=[Q(rng.randint(-7,7)) for _ in range(d)]
    if not norm2(V):V[0]=1
    if not norm2(V2):V2[0]=1
    U=[R([Q(i==j) for i in range(d)],V,V2) for j in range(d)]
    assert all(dot(u,v)==Q(i==j) for i,u in enumerate(U) for j,v in enumerate(U))
    point=sph([Q(rng.randint(-8,8),7) for _ in range(d-1)])
    C=sub(point,R(x,V,V2));z_world=add(C,R(z0,V,V2))
    order=sorted(range(d),key=lambda j:rr[j],reverse=True)
    w=rec(z_world,[U[j] for j in order],[rr[j]/2 for j in order],list(range(d)),s)
    u=RT(sub(w,z_world),V,V2)
    assert sum((u[i]/(rr[i]/2))**2 for i in range(d))<1
    u0=RT(sub(w,C),V,V2);assert scores(u0,A,P)[1]<1
    hits+=1
   banks+=1
 print("mixed-axis true recursive geometry dimension",d)
print("actual mixed-axis banks",banks,"erosions",crops,"strict recursive hits",hits,"recursive levels",rec_count,"expanding Gram PSD controls",gram_checks)
print("effective major anchor banks",anchors,"not longest physical axis",nonmajor,"box-coordinate occurrences",boxaxes)
# Thin-first chart with arbitrary effective widths, including reverse order
# relative to physical axes. Independent rational Gram and projection checks.
chartchecks=0
for d in (3,4,6,8):
 for _ in range(40):
  k=rng.randint(1,d-1);I=rng.sample(list(range(1,d)),k);y=[Q(0)]*d
  for j in I:y[j]=Q(rng.randint(-10,10),100*d)
  u=[Q(1)]+y[1:];F={}
  W={i:Q(1,10**(h+2)*d) for h,i in enumerate(I)}
  # I goes thick-to-thin by w, independent of coordinate order.
  for i in reversed(I):
   f=[Q(0)]*d;f[0]=-y[i];f[i]=1
   q=f[:]
   for j,w in F.items():q=sub(q,mul(dot(q,w)/norm2(w),w))
   assert dot(q,u)==0 and all(dot(q,w)==0 for w in F.values())
   F[i]=q
   g=[Q(0)]*d
   for j,w in F.items():g=add(g,mul(dot(f,w)/norm2(w),w))
   assert g==f
  x=u[:]
  for i,w in F.items():x=add(x,mul(W[i]/10,w))
  for i in range(1,d):
   if i not in I:x[i]=Q(rng.randint(-1000,1000))
  X=dot(x,u);assert X>0
  for i,w in F.items():assert dot(x,w)**2*norm2(u)<=9*W[i]*W[i]*X*X*norm2(w)
  assert 4*x[0]*x[0]*norm2(u)>=X*X and x[0]>0
  for i in I:assert abs(x[i]/x[0]-y[i])<=12*d*W[i]
  chartchecks+=1
print("independent effective-width triangular chart projection controls",chartchecks)
def frame(y,I):
 d=len(y);u=[Q(1)]+y[1:];F={}
 for i in reversed(I):
  v=[Q(0)]*d;v[0]=-y[i];v[i]=1
  for w in F.values():v=sub(v,mul(dot(v,w)/norm2(w),w))
  F[i]=v
 for i in range(1,d):
  if i not in F:F[i]=[Q(i==j) for j in range(d)]
 return u,F
def projI(x,u):
 lo,hi=powerI(norm2(u),Q(1,2));v=dot(x,u)
 a,b=sorted((v/lo,v/hi));return a,b
def absI(l,h):return (Q(0) if l<=0<=h else min(abs(l),abs(h))),max(abs(l),abs(h))
def scoresI(x,U,F,A,P,eps):
 l,h=projI(x,U);l,h=absI((l-(1+A[0]-eps))/A[0],(h-(1+A[0]-eps))/A[0])
 intervals=[(l,h)]+[absI(*[z/A[i] for z in projI(x,F[i])]) for i in range(1,len(A))]
 lo=hi=Q(0);bl=bh=Q(0)
 for (l,h),p in zip(intervals,P):
  if p:lo+=powerI(l,p)[0];hi+=powerI(h,p)[1]
  else:bl=max(bl,l);bh=max(bh,h)
 return max(lo,bl),max(hi,bh)
gridbanks=own=cross=notlong=effectiveorders=0
for A,P in (
 ([Q(100),Q(20),Q(1,100000),Q(1,1000000)],[Q(128),Q(1),Q(16),Q(1)]),
 ([Q(500),Q(50),Q(1,100000),Q(1,200000)],[Q(0),Q(2),Q(1),Q(16)]),
 ([Q(100),Q(20),Q(1),Q(1,10000),Q(1,20000)],[Q(128),Q(3,2),Q(0),Q(1),Q(8)]),
 ([Q(1,2),Q(1,3),Q(1,100000),Q(1,200000)],[Q(128),Q(1),Q(2),Q(0)])):
 T=max([a/p for a,p in zip(A,P) if p]+[Q(0)]);W=max(Q(1),T)
 j=max((i for i in range(len(A)) if P[i]),key=lambda i:A[i]/P[i]) if T>1 else max(range(len(A)),key=lambda i:A[i])
 notlong+=A[j]!=max(A)
 order=[j]+[i for i in range(len(A)) if i!=j];A=[A[i] for i in order];P=[P[i] for i in order]
 d=len(A);w0=[a/powerI(W,1/p)[0] if p else a for a,p in zip(A,P)]
 I=sorted((i for i in range(1,d) if w0[i]<=Q(1,100*d)),key=lambda i:w0[i],reverse=True)
 assert len(I)>=2;effectiveorders+=I!=sorted(I)
 j,k=I[-2:];Ys=[]
 # spacing of exact chosen rational chart parameters bigger than both apertures
 for h,l in product((0,1),repeat=2):
  y=[Q(0)]*d;y[j]=36*d*w0[j]*h;y[k]=36*d*w0[k]*l
  assert max(map(abs,y))<=Q(1,10*d);Ys.append(y)
 Fs=[frame(y,I) for y in Ys]
 Pstock=[]
 for U,F in Fs:
  L,H=powerI(norm2(U),Q(1,2));t=[v/(1+(L+H)/2) for v in U[1:]]
  Pstock.append(sph(t))
 for i,x in enumerate(Pstock):
  assert norm2(x)==1
  for j,(U,F) in enumerate(Fs):
   L,H=scoresI(x,U,F,A,P,min(Q(1,4),A[0]/4))
   if i==j:assert H<1;own+=1
   else:assert L>1;cross+=1
 gridbanks+=1
print("actual strict mixed thin-chart sphere lower banks",gridbanks,"own interior scores",own,"cross-body strict exclusions",cross,"not longest anchor",notlong,"changed thin axis orders",effectiveorders)
print("PASS mixed-exponent unequal-axis spherical weak piercing")
