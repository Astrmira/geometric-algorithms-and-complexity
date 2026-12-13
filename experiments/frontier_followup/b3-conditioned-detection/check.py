from fractions import Fraction as F
import functools,itertools,math
p=F(13,25); q=1-p; a=p*q
w=[F(0),F(25,13),F(25,169),F(3925,2197)]
Q=[F(math.comb(3,j))*p**j*q**(3-j) for j in range(4)]
P=[x*y for x,y in zip(w,Q)]
B=(q/p)**3; eta=P[2]
assert P==[0,F(432,625),F(36,625),F(157,625)]
# log rigorous via atanh, scaling 1<=y<2. remainder <= 2 z^(2N+1)/((2N+1)(1-z²)).
N=12
def near(y):
 z=(y-1)/(y+1); y2=z*z
 s=2*sum(z*y2**j/(2*j+1) for j in range(N))
 return s, s+2*z*y2**N/((2*N+1)*(1-y2))
l2,u2=near(F(2))
def lg(x):
 assert x>0
 k=0
 while x<1: x*=2; k-=1
 while x>=2: x/=2; k+=1
 l,u=near(x)
 return (l+k*l2,u+k*u2) if k>=0 else (l+k*u2,u+k*l2)
def probabilities(r):return [q*q+a*r,a*(1-r),a*(1-r),p*p+a*r]
@functools.cache
def I(r):
 return sum(x*lg(x/y)[0] for x,y in zip(probabilities(r),probabilities(0)) if x)
# 4x4x4 ordered draws, collapsed into two type counts.
pairs=[]
for v in itertools.combinations_with_replacement(range(4),3):
 j=sum(i//2 for i in v); k=sum(i%2 for i in v)
 if j*k: pairs.append((v,j,k,F(math.factorial(3),math.prod(math.factorial(v.count(i)) for i in set(v)))*w[j]*w[k]))
def calc(r,t):
 u=probabilities(r)
 return sum(c*t**((j==2)+(k==2))*math.prod(u[i] for i in v) for v,j,k,c in pairs)
def calcfloat(r,t):
 u=[float(x) for x in probabilities(r)]
 return sum(float(c)*t**((j==2)+(k==2))*math.prod(u[i] for i in v) for v,j,k,c in pairs)
def cmax(t,u,v):
 h=(v-u)/3
 b0,x,y,b3=(calc(u+j*h,t) for j in range(4))
 xx=27*x-8*b0-b3; yy=27*y-b0-8*b3
 return max(b0,b3,(2*xx-yy)/18,(2*yy-xx)/18)
def tile_lower(u,v,c):
 mid=(u+v)/2
 j=min(range(40,151),key=lambda j: math.log(calcfloat(mid,j/40))-2*float(eta)*math.log(j/40))
 t=F(j,40)
 val=lg(cmax(t,u,v))[1]-2*eta*lg(t)[0]
 return I(u)-c*max(val,0),j
# Closed dyadic interval certificate. The only use of floating point is selecting
# a proposed tilt. Every assertion and margin is exact; any selection can be substituted.
def certify(lo,hi,tile):
 stack=[(lo,hi,0)]; leaves=[]; maxd=0
 while stack:
  u,v,d=stack.pop()
  guard=tile(u,v)
  margin=guard[0] if isinstance(guard,tuple) else guard
  if margin>0: leaves.append((u,v,margin));maxd=max(maxd,d)
  else:
   assert d<18, (u,v,margin)
   mid=(u+v)/2
   stack.extend(((mid,v,d+1),(u,mid,d+1)))
 return len(leaves),maxd,min(x[2] for x in leaves)
c=F(149,125)
lo,hi=F(1,8),F(1)
n,dep,mar=certify(lo,hi,lambda u,v:tile_lower(u,v,c))
print("TV conditional lower c <= 1.192; accepted intervals =",n,"depth =",dep,"margin >", int(mar*10**9),"/1e9")
assert 8*a*a>c*B/8
print("central Pinsker exact",8*a*a,"versus",c*B/8)
# Match type means D(P || Q*(1+r^3(w-1))) strictly decreases for r in [0,1],
# while I(r) increases. Thus simple conservative endpoint bond.
H=-p*lg(p)[0]-q*lg(q)[0]
def D(r):
 return sum(P[j]*lg(w[j]/(1+r**3*(w[j]-1)))[0] for j in (1,2,3))
for cutoff in (F(19,20),F(953,1000),F(954,1000)):
 n,dep,mar=certify(F(0),cutoff,lambda u,v: 4*D(v)+I(u)-H)
 print("4n strong-overlap cutoff",cutoff,"accepted intervals =",n,"depth =",dep,"margin >", int(mar*10**9),"/1e9")
assert F(71,50)*D(0)>H
print("strong null exclusion: 1.42 KL > H, exact verified")
