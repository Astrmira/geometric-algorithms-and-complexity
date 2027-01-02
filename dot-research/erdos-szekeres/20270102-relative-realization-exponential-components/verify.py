"""Independent exact rational verification; no reliance on search.py."""
from fractions import Fraction as Q
from itertools import combinations
from pathlib import Path
import json
P=Path(__file__).resolve().parent
S=json.loads((P/'stock.json').read_text())
old=[tuple(map(Q,p))for p in S['old']]
W=[[tuple(map(Q,p))for p in L]for L in S['witnesses']]
B=[(0,0),(10,-10),(26,-30)]
E=[(1,0),(0,1),(Q(-4,5),2)]
N=[(-v,u)for u,v in E]
lo,hi,w=Q(3,10),Q(7,10),Q(1,10**11)
e=Q(1,10**10);a,b=Q(9,20),Q(11,20);C=1/((15-a)*(15-b)-15)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def scale(a,t):return tuple(x*t for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def det(a,b,c):return cross(sub(b,a),sub(c,a))
def sgn(x):return (x>0)-(x<0)
def site(i,u,v=0):return add(B[i],add(scale(E[i],u),scale(N[i],v)))
def params(i,p):
 q=sub(p,B[i]);g=dot(E[i],E[i]);return dot(q,E[i])/g,dot(q,N[i])/g
def f(i,u):
 if i<2:
  z=(10,20)[i];return ((1-2*e*z)*u+e*z*z)/(1-e*u)
 return ((1+C*(a+b))*u-C*a*b)/(1+C*u)
def signs(X):return tuple(sgn(det(*R))for R in combinations(X,3))
full=old+W[0]
assert len(old)==27 and len(W)==2 and all(len(A)==3 for A in W)
a0=signs(full);a1=signs(old+W[1]);assert a0==a1 and 0 not in a0
assert len(a0)==4060
# Every prescribed guard line is an actual old-pair line. Its fixed target side
# forces the corresponding u/v bound, using one existing strictly interior witness.
guard=[];used=set()
for i,d,t,p,q in S['guards']:
 t=Q(t); assert p>=3 and q>=3 and p!=q and p not in used and q not in used
 used.update((p,q));uv1=params(i,old[p]);uv2=params(i,old[q]);j=1-d
 assert uv1[j]==uv2[j]==t and uv1[d]!=uv2[d]
 U=[params(i,Y[i])[j]for Y in W]
 assert all(z!=t for z in U)and sgn(U[0]-t)==sgn(U[1]-t)
 assert (d==0 and t in(-w,w)) or (d==1 and t in(lo,hi))
 assert all(-w<params(i,Y[i])[1]<w and lo<params(i,Y[i])[0]<hi for Y in W)
 guard.append((i,d,t,sgn(U[0]-t)))
assert set(guard)=={(i,d,t,s)for i in range(3)for d,t,s in((0,-w,1),(0,w,-1),(1,lo,1),(1,hi,-1))}
assert used==set(range(3,27))
# Full on-line anchor identity and uniform off-line error.
err=[];detail=[]
for i in range(3):
 j=(i+1)%3;p=old[i]
 for u in (Q(0),Q(1,2),Q(1)):
  assert det(p,site(i,u),site(j,f(i,u)))==0
 # The expression after clearing a linear denominator is quadratic, so the three
 # tests prove the identity at every u with that denominator nonzero.
 assert all((1-e*u)>0 and (1+C*u)>0 for u in(lo,hi))
 K=[cross(sub(site(i,u),p),E[j])for u in(lo,hi)]
 assert sgn(K[0])==sgn(K[1])!=0
 M=min(map(abs,K));A=max(abs(cross(N[i],sub(site(j,u),p)))for u in(lo,hi));D=max(abs(cross(sub(site(i,u),p),N[j]))for u in(lo,hi))
 h=w*(A+D)+w*w*abs(cross(N[i],N[j]));eta=h/M;err.append(eta)
 for Y in W:
  U,V=params(i,Y[i]),params(j,Y[j])
  assert U[1]==V[1]==0 and V[0]>f(i,U[0])
  assert sgn(det(p,Y[i],Y[j]))==sgn(K[0])
 detail.append({'edge':i,'min_K':str(M),'error':str(h),'parameter_error':str(eta)})
# At u0=1/2, first two signed constraints force u2>1/2-eta0-eta1, because
# f_i(u)-u=e(u-z)^2/(1-eu)>0 on [lo,hi]. f2 is strictly increasing there.
assert C>0 and 1+C*(a+b)+C*C*a*b>0
L=Q(1,2)-err[0]-err[1];assert lo<L<hi
G=f(2,L)-err[2]-Q(1,2);assert G>0
assert params(0,W[0][0])[0]<Q(1,2)<params(0,W[1][0])[0]
# Each new point lies strictly inside a triangle of old labels, hence every
# selected pair has both sides and the prior pair contractibility theorem applies.
def in_tri(p,T):
 D=sgn(det(*T));return D!=0 and all(sgn(det(T[i],T[(i+1)%3],p))==D for i in range(3))
tri=[]
for Y in W:
 tri.append([next([i,j,k] for i,j,k in combinations(range(27),3)if in_tri(p,[old[i],old[j],old[k]]))for p in Y])
# Replication-safe direction avoids every internal pair's orientation-changing
# cone between states (the two whole states, not interpolation).
A=old+W[0];B0=old+W[1]
z=next((1,k) for k in range(-100,101)if all(sgn(cross(sub(A[j],A[i]),(1,k)))==sgn(cross(sub(B0[j],B0[i]),(1,k)))!=0 for i,j in combinations(range(30),2)))
R={'old':27,'new':3,'orientations_per_state':len(a0),'strict_guard_lines':len(guard),'anchors':detail,'u0_forbidden_half_margin':str(G),'u0_forbidden_half_margin_decimal':float(G),'strict_hull_witness_triangles':tri,'replication_safe_direction':z,'internal_pair_directions_checked':435}
s=json.dumps(R,indent=2)+'\n'
if(P/'results.json').exists():assert(P/'results.json').read_text()==s
else:(P/'results.json').write_text(s)
print(s,end='');print('MATCH full 30-point real topology obstruction')
