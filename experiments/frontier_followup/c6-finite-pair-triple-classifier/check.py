from fractions import Fraction as F
from itertools import combinations
A=(19,-4,2,13,-19,9)
B=(-5,-17,-10,-13,3,10)
X=(F(-21,4),F(-319,120),F(-81,920),F(123,104))
p=lambda j,x:A[j]+B[j]*x
u=[((1-t*t)/(1+t*t),2*t/(1+t*t)) for t in [F(j+1,8) for j in range(6)]]
def dot(v,w):return sum(a*b for a,b in zip(v,w))
def mult(v,w):return (v[0]*w[0]-v[1]*w[1],v[0]*w[1]+v[1]*w[0])
def minus(v,w):return tuple(x-y for x,y in zip(v,w))
def cross(v,w):return v[0]*w[1]-v[1]*w[0]
w=[mult(a,a) for a in u];a=[u[j]+w[j] for j in range(6)]
eps=min(1-dot(h,k) for h,k in combinations(u,2))/100
seen={};hits=[0]*3
def register(site,v):
 assert site not in seen and v not in seen.values()
 S=[j for j in range(6) if p(j,site[0])==site[1]]
 b=[1-dot(z,v) for z in a]
 assert all(z==0 if j in S else z>0 for j,z in enumerate(b))
 hits[len(S)]+=1;seen[site]=v
for f,x in enumerate(X,1):
 c=(f*eps,F(0))
 P=[tuple((1-dot(w[j],c))*z for z in u[j])+c for j in range(6)]
 assert all(cross(minus(P[j][:2],P[i][:2]),minus(P[k][:2],P[i][:2]))>0
            for i,j,k in combinations(range(6),3))
 for j in range(6):register((x,p(j,x)),P[j])
 mean=tuple(sum(z)/6 for z in zip(*P))
 extras=sorted({p(j,x)+d for j in range(6) for d in (-1,1)}|{F(0),F(1),F(2)})
 extras=[y for y in extras if all(p(j,x)!=y for j in range(6))]
 for k,y in enumerate(extras,1):
  t=F(k,2*len(extras)+2);register((x,y),tuple((1-t)*a+t*b for a,b in zip(mean,P[0])))
xp=set()
for i,j in combinations(range(6),2):
 x=F(A[j]-A[i],B[i]-B[j]);assert x not in xp and x not in X;xp.add(x)
 c=4+2*dot(u[i],u[j])
 v=tuple(4*(g+h)/c for g,h in zip(u[i],u[j]))+tuple(-2*z/c for z in mult(u[i],u[j]))
 register((x,p(i,x)),v)
assert hits[1:]==[24,15] and 15>3*6-6
print('explicit rational d4 points by incidence degree',hits,'distinct crossing bases',len(xp))
print('exact primal fixed cyclic order 0,1,2,3,4,5 at all four observation fibers')
# A true triple example: line j0 participates in exactly two triple concurrences.
AA=(0,0,0,-3,-4,7);BB=(0,1,2,3,4,5);G={}
for i,j in combinations(range(6),2):
 x=F(AA[j]-AA[i],BB[i]-BB[j]);y=AA[i]+BB[i]*x
 G.setdefault((x,y),set()).update((i,j))
assert max(map(len,G.values()))==3
assert sorted(sorted(S) for S in G.values() if len(S)==3)==[[0,1,2],[0,3,4]]
order=[1,0,3,2,4,5]; t={j:i for i,j in enumerate(order)}
for S in G.values():
 if len(S)==2:
  i,j=map(t.get,S);f=lambda x:(x-i)**2*(x-j)**2
 else:
  i,j,k=sorted(map(t.get,S))
  if j!=i+1:i,j,k=j,k,i
  assert j==i+1
  f=lambda x:(x-i)*(x-j)*(x-k)**2
 assert all(f(t[x])==0 if x in S else f(t[x])>0
            for x in range(6))
print('genuine line triple sites',sum(len(z)==3 for z in G.values()),'all other crossing sites',sum(len(z)==2 for z in G.values()))
