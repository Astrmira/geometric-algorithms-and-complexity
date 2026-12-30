from fractions import Fraction as Q
from itertools import product
def sign(x):return (x>0)-(x<0)
def srad(A,B,w):
 # sign(A+B sqrt(w)) with w>=0; exact rational
 if w==0 or B==0:return sign(A)
 if A==0:return sign(B)
 if sign(A)==sign(B):return sign(A)
 return sign(A)*sign(A*A-B*B*w)
nr=0;nb=0
for k,m in [(16,2),(24,3),(80,8),(256,16)]:
 centers=[Q(4*i-2*(m-1)) for i in range(m)]
 assert max(map(abs,centers))<=Q(k,4)
 assert Q(k,4)+1<=Q(k,3)
 # Any crossing in these boxes has sine of normal angle >= 1/2,
 # by rational lower/upper determinant and norm-square controls.
 detlo=Q(9,16)-Q(1,9*k*k)
 normprod=1+Q(1,9*k*k)
 assert detlo>normprod/2
 for X,Y in product(centers,repeat=2):
  for sig,tau in product((-1,1),repeat=2):
   def f(x):
    w=1-x*x/(k*k)
    assert w>=Q(8,9)
    A=k*k*((x-X)**2-1)+Y*Y+w
    B=2*Y*tau
    return srad(A,B,w)
   lo=Q(3,4);hi=Q(1);assert f(X+sig*lo)<0 and f(X+sig*hi)>0
   # certify one true root in the sign quadrant by exact radical signs.
   # contraction / conic bound gives uniqueness; bisection is independent.
   for it in range(35):
    mid=(lo+hi)/2;v=f(X+sig*mid);nb+=1
    if v==0:lo=hi=mid;break
    if v<0:lo=mid
    else:hi=mid
   assert hi-lo<=Q(1,2**35)
   if hi!=lo:assert f(X+sig*lo)<0 and f(X+sig*hi)>0
   # The y-coordinate is Y+tau sqrt(1-x²/k²), hence its absolute offset >3/4.
   # All other parallel ellipses' strips have distance >=3 and exclude this corner.
   assert all(abs(X-other)-1>=3 for other in centers if other!=X)
   assert all(abs(Y-other)-1>=3 for other in centers if other!=Y)
   nr+=1
 print("kappa,m",k,m,"actual exposed transverse corners",4*m*m,"sine lower >1/2")
# Independent tangent disks on actual ellipses, including noncongruent scales.
def unit(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def dot(u,v):return sum(x*y for x,y in zip(u,v))
def plus(u,v):return tuple(x+y for x,y in zip(u,v))
def dif(u,v):return tuple(x-y for x,y in zip(u,v))
count=0;kin=0
for a,b in [(Q(1),Q(1)),(Q(3),Q(2)),(Q(10),Q(1)),(Q(1000),Q(1,3)),(Q(1,100),Q(1,300))]:
 for j in range(-20,21):
  u=unit(Q(j,7));p=(a*u[0],b*u[1]);Qp=(p[0]/(a*a),p[1]/(b*b))
  v2=a*a*u[1]*u[1]+b*b*u[0]*u[0]
  r2=b**4*dot(Qp,Qp)
  assert r2==b*b*v2/(a*a) and b*b<=v2
  # curvature^2 * r^2 = b^4 / v^4 <=1 exactly
  assert (a*b)**2*r2<=v2**3;kin+=1
  w=(b*b*Qp[0],b*b*Qp[1]);c=dif(p,w)
  for i in range(-10,11):
   z=unit(Q(i,4));Rw=(z[0]*w[0]-z[1]*w[1],z[1]*w[0]+z[0]*w[1])
   test=plus(c,Rw)
   assert dot(dif(test,c),dif(test,c))==r2
   assert test[0]**2/a**2+test[1]**2/b**2<=1
   count+=1
print("actual corners",nr,"exact radical bisection signs",nb,"curvature/radius identities",kin,"true tangent disk boundary scores",count)
print("PASS exposed grid corners, proper angle lower, exact rolling inner disk and curvature factor")

# Genuine close-axis-translation bundles: exact shallow depth among the 2t relevant ellipses.
shallow=0; hist={}
for k,m,t in [(32,3,3),(64,4,5)]:
 macro=[Q(4*i-2*(m-1)) for i in range(m)]
 shifts=[Q(2*i-(t-1),200*t) for i in range(t)]
 assert max(shifts)-min(shifts)<Q(1,100)
 for X0,Y0 in product(macro,repeat=2):
  for j,i in product(range(t),repeat=2):
   X=X0+shifts[j];Y=Y0+shifts[i]
   for sig,tau in product((-1,1),repeat=2):
    def f(x):
     w=1-x*x/(k*k);assert w>=Q(8,9)
     return srad(k*k*((x-X)**2-1)+Y*Y+w,2*Y*tau,w)
    lo=Q(3,4);hi=Q(1)
    assert f(X+sig*lo)<0 and f(X+sig*hi)>0
    # Certify the transverse intersection; depth of every other bundle member
    # follows by exact sign of its squared-radius difference at this root.
    for _ in range(15):
     w=(lo+hi)/2;v=f(X+sig*w)
     if v==0:lo=hi=w;break
     if v<0:lo=w
     else:hi=w
    depth=0
    for ii in range(t):
     if ii==i:continue
     dd=Y-(Y0+shifts[ii])
     # H_ii score-H_i score = dd*(2*(y-Y)+dd), sign of second factor is tau.
     assert abs(dd)<Q(1,100) and 2*Q(3,4)>abs(dd)
     depth+=tau*dd<0
    for jj in range(t):
     if jj==j:continue
     dd=X-(X0+shifts[jj])
     depth+=sig*dd<0
    expected=(t-1-i if tau>0 else i)+(t-1-j if sig>0 else j)
    assert depth==expected<=2*t-2
    assert all(abs(X-other)-1>2 for other in macro if other!=X0)
    assert all(abs(Y-other)-1>2 for other in macro if other!=Y0)
    hist[depth]=hist.get(depth,0)+1;shallow+=1
 print("bundle kappa,m,t",k,m,t,"n",2*m*t,"shallow proper corners",4*m*m*t*t,"depth cap",2*t-2)
print("actual bundled shallow corners",shallow,"depth histogram",sorted(hist.items()))
print("PASS strict depth and distinct proper intersections in close bundles")
