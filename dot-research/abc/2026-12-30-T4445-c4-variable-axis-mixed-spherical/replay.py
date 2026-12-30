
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


rng=Random(123003);banks=erosions=hits=common_r=0
for d in (3,4,5):
 for ex in ([Q(1),Q(1),Q(1),Q(1),Q(1)],[Q(64),Q(1),Q(16),Q(2),Q(8)],[Q(3,2),Q(2),Q(5,4),Q(0),Q(4)],[Q(0),Q(1),Q(4),Q(2),Q(0)],[Q(4),Q(0),Q(0),Q(0),Q(0)]):
  P=ex[:d];p=P[0];q=min([v for v in P[1:] if v]+[Q(100000)]) if any(P[1:]) else Q(0)
  c=Q(1,1000*d*d)
  for b0,Amax in ((Q(1,256),Q(1)),(Q(1,32),Q(128))):
   a=b0
   while a<=Amax:
    if a<=1:
     s=b0
     if p and q:
      F=p*2**floor(q)
      while a>s*F:s*=F
     r=[c*s]+[c*b0]*(d-1)
    else:
     s=Q(1);W=max(Q(1),Amax/p) if p else Q(1)
     r=[c]+[c*min(Q(1),b0/powerI(W,1/pi)[1]) if pi else c*min(Q(1),b0) for pi in P[1:]]
    common_r+=1
    for b in (b0,a):
     A=[a]+[b]*(d-1);assert all(r[i]<=c*A[i] for i in range(d))
     T=max([a/pi for a,pi in zip(A,P) if pi]+[Q(0)])
     ee=sum(powerI(ri/ai,pi)[1] for ri,ai,pi in zip(r,A,P) if pi)
     assert T*ee<=3*d*c*s
     pairs=[[Q(0)]*d]
     for i in (0,d-1):
      z=[Q(0)]*d;z[i]=A[i];pairs.append(z)
     for x in pairs:
      z0,_=erode(x,A,P,r);assert norm2(sub(x,z0))<(s/Q(20))**2;erosions+=1
      V=[Q(rng.randint(-7,7)) for _ in range(d)];V2=[Q(rng.randint(-7,7)) for _ in range(d)]
      if not norm2(V):V[0]=1
      if not norm2(V2):V2[0]=1
      U=[R([Q(i==j) for i in range(d)],V,V2) for j in range(d)]
      assert all(dot(u,v)==Q(i==j) for i,u in enumerate(U) for j,v in enumerate(U))
      pt=sph([Q(rng.randint(-8,8),7) for _ in range(d-1)]);C=sub(pt,R(x,V,V2));z=add(C,R(z0,V,V2))
      order=sorted(range(d),key=lambda i:r[i],reverse=True)
      w=rec(z,[U[i] for i in order],[r[i]/2 for i in order],list(range(d)),s)
      loc=RT(sub(w,z),V,V2)
      assert sum((loc[i]/(r[i]/2))**2 for i in range(d))<1
      assert scores(RT(sub(w,C),V,V2),A,P)[1]<1
      hits+=1
     banks+=1
    a*=4
 print("mixed-power common multiscale sphere mesh dimension",d)
print("actual variable-axis banks",banks,"common erosion radii",common_r,"exact cubical erosions",erosions,"strict recursive hits",hits,"recursive levels",rec_count,"expanding Gram controls",gram_checks)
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

# Real finite common stock across all dyadic sizes with extra density
# placed only on the thinnest-p coordinate in the projective parameter box.
clouds=actual_members=queries=real_hits=constraints=cloudbanks=0
for P in ([Q(16),Q(1),Q(8)],[Q(3,2),Q(8),Q(5,4)],[Q(2),Q(8),Q(1),Q(0)]):
 d=len(P);p=P[0];q=min(pi for pi in P[1:] if pi);I=sorted(range(1,d),key=lambda i:P[i] if P[i] else Q(100000),reverse=True);thin=I[-1]
 assert P[thin]==q
 b0=Q(1,1000);eps=b0/100;ases=[];a=b0
 while a<=1:ases.append(a);a*=2
 side=Q(1,12*d)
 Ns=[17 if i==thin else 3 for i in range(1,d)]
 Ys=[]
 for js in product(*[range(N) for N in Ns]):
  y=[Q(0)]+[side*(Q(2*j,N-1)-1) for j,N in zip(js,Ns)];Ys.append(y)
 Fs=[frame(y,I) for y in Ys]
 for U,F in Fs:
  L,H=powerI(norm2(U),Q(1,2));t0=[v/(1+(L+H)/2) for v in U[1:]]
  for offset in (Q(-1,10**14),Q(1,10**14)):
   t=t0[:];t[thin-1]+=offset;x=sph(t);assert norm2(x)==1;clouds+=1
   for a in ases:
    lo,hi=scoresI(x,U,F,[a]+[b0]*(d-1),P,eps)
    assert hi<1;actual_members+=1
 # Independent actual weak point queries in fixed chart (strict membership
 # classified exact; projected candidate windows checked against true bodies).
 for C0 in (Q(1),Q(1)+b0,Q(1)+4*b0,Q(6,5),Q(2)):
  for delt in (Q(0),Q(1,60),-Q(1,50)):
   x=[C0]+[C0*delt if i==thin else Q(0) for i in range(1,d)]
   rootlo,roothi=powerI(norm2(x),Q(1,2));h=max(Q(0),roothi-(1-eps));queryhits=0
   for a in ases:
    v=min(Q(1),p*h/a)
    rr=[None]+[12*d*b0*(powerI(v,1/pi)[1] if pi else Q(1)) for pi in P[1:]]
    n=0
    for y,(U,F) in zip(Ys,Fs):
     lo,hi=scoresI(x,U,F,[a]+[b0]*(d-1),P,eps);queries+=1
     assert hi<=1 or lo>1,(P,a,x,y,lo,hi)
     if hi<=1:
      n+=1;real_hits+=1
      assert h<=(3+d)*a
      for i in range(1,d):
       assert abs(x[i]/x[0]-y[i])<=rr[i];constraints+=1
    # Exact parameter-grid upper from a bounding rectangle.
    boxn=1
    for i,N in enumerate(Ns,1):
     boxn*=1+floor(rr[i]*(N-1)/side)
    assert n<=min(len(Ys),boxn)
    queryhits+=n
   # Counting in other directions is dimension constant; thinnest
   # direction can be densely sampled. Use a rational ceil-log bound.
   ell=0
   while 2**ell<p:ell+=1
   K=Q(1)
   for i,N in enumerate(Ns,1):
    if i!=thin:K*=1+12*d*b0*(N-1)/side
   assert queryhits<=K*(len(ases)+12*d*b0*(Ns[thin-1]-1)/side*8*(q+ell+2))
 cloudbanks+=1
 print("real common chart palette",P,"directions",len(Ys),"dyadic sizes",len(ases))
print("actual finite common-stock banks",cloudbanks,"rational labels",clouds,"strict all-size incidences",actual_members,"actual weak-point body scores",queries,"real hits",real_hits,"projective box inequalities",constraints)
# Independent pure/finite multiscale aperture sums, using product score
# volume and the one-coordinate dense count bound.
num=0
for p,qvec in ((Q(1),[Q(1),Q(8),Q(0)]),(Q(16),[Q(4),Q(1),Q(64)]),(Q(2**60),[Q(16),Q(1),Q(0)]),(Q(2),[Q(128),Q(64),Q(0)])):
 q=min(v for v in qvec if v);sigma=sum(1/v for v in qvec if v);ell=0
 while 2**ell<p:ell+=1
 for b0 in (Q(1,64),Q(1,2**100)):
  ases=[];a=b0
  while a<=1:ases.append(a);a*=2
  for h in (Q(0),b0/100,b0,3*b0,Q(1,64),Q(1),Q(2),Q(3)):
   vals=[min(Q(1),p*h/a) for a in ases if h<=6*a]
   assert sum(powerI(v,sigma)[1] for v in vals)<=8*(q+ell+2)
   assert sum(powerI(v,1/q)[1] for v in vals)<=8*(q+ell+2)
   num+=2
print("exact aggregate volume and one-thinnest-coordinate counts",num)
print("PASS mixed-power variable-axis spherical weak piercing")
