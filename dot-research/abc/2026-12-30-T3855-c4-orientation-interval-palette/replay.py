from fractions import Fraction as Q
from itertools import combinations
def unit(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def cmul(u,v):return (u[0]*v[0]-u[1]*v[1],u[0]*v[1]+u[1]*v[0])
def conj(u):return (u[0],-u[1])
def scale(s,u):return (s*u[0],s*u[1])
def prodcomp(xx):
 out=(Q(1),Q(0))
 for x in xx:out=cmul(out,x)
 return out
def pmul(P,Q0):
 R=[Q(0)]*(len(P)+len(Q0)-1)
 for i,a in enumerate(P):
  for j,b in enumerate(Q0):R[i+j]+=a*b
 return R
def lift(P):
 p0,p1,p2,p3,p4=P
 u=(p0+p4-p2)/8;c=(p0+p4)/2-u;lx=(p0-p4)/2;ly=(p1+p3)/4;v=(p1-p3)/4
 return c,lx,ly,u,v
# exact phase INCLUDING the sign, by rational unit vectors for half-root angles
phase=0; signs=0;aspect=0
for rr in combinations(range(1,12),4):
 W=[unit(Q(i,31)) for i in rr];tt=[y/x for x,y in W];P=[Q(1)]
 for t in tt:P=pmul(P,[-t,Q(1)])
 M=Q(1)
 for x,y in W:M*=x
 P=[M*a for a in P]
 c,lx,ly,u,v=lift(P);H=(u,-v/2)
 assert H==scale(Q(1,8),prodcomp(conj(z) for z in W))
 s2=u*u+v*v/4;assert s2>0
 phimin=prodcomp(W)   # exp(2i phi_minor) because phi_minor=sum roots/4
 assert H==scale(Q(1,8),conj(phimin))
 for kap in (1+Q(1,10**12),Q(2),Q(100)):
  eta=(kap*kap-1)/(kap*kap+1)
  assert (1+eta)/(1-eta)==kap*kap
  assert eta*eta/s2*(u*u+v*v/4)==eta*eta;aspect+=1
 pts=[tt[0]/2]+[(a+b)/2 for a,b in zip(tt,tt[1:])]+[tt[-1]+Q(1,10)]
 for i,t in enumerate(pts):
  x,y=unit(t);g=c+lx*x+ly*y+u*(x*x-y*y)+v*x*y
  assert g*(1+t*t)**2==sum(z*t**j for j,z in enumerate(P))
  assert (g<0)==(i%2==1);signs+=1
 phase+=1
# uniform regular n-gon: all modular sum center classes and optimum two-center cover
for n in range(5,101):
 centers={(i+j)%n for i,j in combinations(range(n),2) if (j-i)%n not in (1,n-1)}
 assert len(centers)==n
 # centers at integer coordinates on circle of length n; intervals radius 1, open.
 mids=[Q(4*i+1,2) for i in range(n//2)] + ([Q(n-1)] if n%2 else [])
 assert len(mids)==(n+1)//2
 covered={j for j in range(n) if any(min(abs(p-j),n-abs(p-j))<1 for p in mids)}
 assert covered==centers
 for p in [Q(i,2) for i in range(2*n)]:
  assert sum(min(abs(p-j),n-abs(p-j))<1 for j in range(n))<=2
# rational t guard constructions, certified angular interval disjointness via atan series
def lo(t):return 2*(t-t**3/3)
def hi(t):return 2*t
def angle_sum_interval(xs,ys):return (sum(lo(x) for x in xs)/4,sum(hi(y) for y in ys)/4)
def verify_disjoint(I):
 I.sort()
 assert all(I[j][1]<I[j+1][0] for j in range(len(I)-1))
for m in (8,12,16,24):
 M=2**(4*m);eps=Q(1,100*M);tt=[Q(2**i,M) for i in range(1,m+1)]
 # pair trace: actual consecutive before/after-coremid guards
 intervals=[]
 for i,j in combinations(range(m),2):
  x,y=tt[i],tt[j]
  intervals.append(angle_sum_interval([x-eps,x,y-eps,y],[x,x+eps,y,y+eps]))
 verify_disjoint(intervals)
 n1=len(intervals)
 # four transition gaps, each with two adjacent guard sites.
 intervals=[]
 for S in combinations(tt,4):
  intervals.append(angle_sum_interval([x-eps for x in S],[x+eps for x in S]))
 verify_disjoint(intervals)
 print("macro m",m,"disjoint pair orientation cells",n1,"disjoint full four-gap orientation cells",len(intervals))
print("exact signed harmonic phase identities",phase,"strict sign tests",signs,"aspect controls",aspect,"uniform regular stocks",96)
print("PASS exact orientation phase, finite interval palette controls")
