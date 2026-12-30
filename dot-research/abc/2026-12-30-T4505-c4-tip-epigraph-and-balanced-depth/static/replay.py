
from fractions import Fraction as Q
from itertools import combinations,product
from random import Random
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

# lambda=2, c=0; kappa=e^s rational, hence a=kappa^3,b=kappa.
u0=Q(7,25);root0=Q(24,25)
assert u0*u0+root0*root0==1 and u0*u0<Q(1,6)
def params(k):
 return k**3,k,u0*k,k*k*u0/root0,k/root0**3
def FI(k,z):
 z=abs(z);a,b,z0,v0,K0=params(k)
 if z>=z0:
  out=a*(1-root0)+v0*(z-z0)+K0*(z-z0)**2/2
  return out,out
 l,h=powerI(1-(z/b)**2,Q(1,2))
 return a*(1-h),a*(1-l)
def absI(l,h):return (Q(0) if l<=0<=h else min(abs(l),abs(h))),max(abs(l),abs(h))
def Fbox(k,l,h):
 l,h=absI(l,h);return FI(k,l)[0],FI(k,h)[1]
def KI(k,v):
 a,b,z0,v0,K0=params(k)
 if abs(v)>=v0:return K0,K0
 l,h=powerI(1+(v/(k*k))**2,Q(3,2));return k*l,k*h
def inverseI(k,v):
 a,b,z0,v0,K0=params(k)
 if abs(v)>=v0:
  z=z0+(abs(v)-v0)/K0
  return ((z,z) if v>=0 else (-z,-z))
 l,h=powerI(v*v+k**4,Q(1,2))
 l,h=sorted((k*v/l,k*v/h))
 return l,h
def DI(k,v,d):
 l,h=inverseI(k,v)
 L,H=Fbox(k,l+d,h+d);l0,h0=Fbox(k,l,h)
 return L-h0-v*d,H-l0-v*d
Kchecks=Dchecks=joins=0
ks=[Q(1,8),Q(1,4),Q(1,2),Q(1),Q(3,2),Q(2),Q(4),Q(8),Q(16),Q(64)]
for k,j in zip(ks,ks[1:]):
 for v in (Q(-10),Q(-1),Q(-1,100),Q(0),Q(1,100),Q(1),Q(10),Q(1000),params(k)[3],params(j)[3]):
  assert KI(k,v)[1]<KI(j,v)[0];Kchecks+=1
  joins+=(abs(v)==params(k)[3] or abs(v)==params(j)[3])
  for d in (Q(-3),Q(-1,8),Q(-1,100),Q(1,100),Q(1,8),Q(3)):
   assert DI(k,v,d)[1]<DI(j,v,d)[0],(k,j,v,d,DI(k,v,d),DI(j,v,d))
   Dchecks+=1
print("exact fixed-slope curvature comparisons",Kchecks,"join cases",joins,"strict Bregman comparisons",Dchecks)
def GI(k,t,x,y):
 l,h=FI(k,y-t);return x-h,x-l
def Gbox(k,l,h,x,y):
 L,H=Fbox(k,y-h,y-l);return x-H,x-L
def compareI(k,t,p,q):
 a,b=GI(k,t,*p);c,d=GI(k,t,*q);return a-d,b-c
def crossing(k,p,q):
 # y_p<y_q: G_p-G_q strictly decreases with derivative <=-k*(y_q-y_p).
 assert p[1]<q[1]
 lo=Q(-1);hi=Q(1)
 while compareI(k,lo,p,q)[0]<=0:lo*=2
 while compareI(k,hi,p,q)[1]>=0:hi*=2
 for _ in range(65):
  mid=(lo+hi)/2;l,h=compareI(k,mid,p,q)
  if l>0:lo=mid
  elif h<0:hi=mid
  else:
   e=max(abs(l),abs(h))/(k*(q[1]-p[1]))
   return max(lo,mid-e),min(hi,mid+e)
 return lo,hi
rng=Random(9881);activecontrols=pair_roots=births=adjstates=generic_banks=0
for z in range(18):
 n=7;P=[(Q(rng.randrange(-200,200),13),Q(i,5)+Q(rng.randrange(0,5),100)) for i in range(n)]
 observed=set();old=set();Aedges=set()
 for k in ks:
  W={(i,j):crossing(k,P[i],P[j]) for i,j in combinations(range(n),2)}
  pair_roots+=len(W)
  active=[]
  for i in range(n):
   if i==0 or i==n-1:active.append(i);continue
   lo1=max(W[j,i][0] for j in range(i));hi1=max(W[j,i][1] for j in range(i))
   lo2=min(W[i,j][0] for j in range(i+1,n));hi2=min(W[i,j][1] for j in range(i+1,n))
   assert hi1<lo2 or lo1>hi2,(P,k,i,lo1,hi1,lo2,hi2)
   if hi1<lo2:active.append(i)
  act=set(active);assert old<=act
  births+=len(act-old);old=act;observed.update(act)
  Aedges.update(zip(active,active[1:]))
  activecontrols+=n
 assert len(Aedges)<=2*n-3
 adjstates+=len(Aedges);generic_banks+=1
print("actual static winner births controls",generic_banks,"winner decisions",activecontrols,"pair crossing intervals",pair_roots,"observed cumulative births",births,"distinct adjacent pairs",adjstates)
# Strictly quadratic obstruction for persistent prefix envelopes, with
# actual rational axis-law kappa and certified true elliptical tip scores.
N=30;delta=Q(1,10**5*N**4);pairs=compares=quad=0
for m in range(2,N+1):
 for j in range(1,m):
  k=Q(2*(2*j+m));fj=Q(j**3)-k*j*j/2;fm=Q(m**3)-k*m*m/2
  slope=(fm-fj)/(m-j);t0=-slope/k;eps=Q(1,100)/(k*m)
  tl=delta*(t0-eps);th=delta*(t0+eps)
  p=(delta**2*j**3,delta*j);q=(delta**2*m**3,delta*m)
  L=compareI(k,tl,p,q);H=compareI(k,th,p,q)
  assert L[0]>0 and H[1]<0
  # all tests are inside the actual elliptical (not tail) pieces
  assert all(max(abs(delta*i-tl),abs(delta*i-th))<params(k)[2] for i in range(1,m+1))
  # Certify strict separation at the entire bracket, not an approximate tie.
  minji=min(Gbox(k,tl,th,*p)[0],Gbox(k,tl,th,*q)[0])
  for i in range(1,m+1):
   if i in (j,m):continue
   assert (i-j)**2*(i-m)<0;quad+=1
   r=(delta**2*i**3,delta*i)
   assert Gbox(k,tl,th,*r)[1]<minji,(m,j,i,minji,Gbox(k,tl,th,*r))
   compares+=1
  pairs+=1
print("actual quadratic-like prefix bank",N,"strict true adjacent pair witnesses",pairs,"interval separation checks",compares,"exact polynomial sign controls",quad)
print("PASS slope-ordered static epigraph and quadratic persistent-prefix obstruction")
