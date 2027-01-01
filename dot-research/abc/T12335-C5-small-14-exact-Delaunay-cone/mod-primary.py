from sympy import isprime,primitive_root,sqrt_mod
from math import comb
import itertools as it,json,sys,time
N=7;k=2;u=1;v=3
p=1000000000000
p += (1-p)%(4*N)
for passnum in range(10000):
 if not isprime(p):p+=4*N;continue
 z=pow(int(primitive_root(p)),(p-1)//N,p);I=int(sqrt_mod(p-1,p));assert pow(z,N,p)==1 and z!=1 and I*I%p==p-1
 Z=[pow(z,j,p) for j in range(N)]
 inv=lambda x:pow(int(x)%p,-1,p)
 aa=48*inv(73)%p;bb=55*inv(73)%p
 def ip(t):
  return (aa*aa*(Z[t%N]+Z[-t%N])+bb*bb*(Z[k*t%N]+Z[-k*t%N]))*inv(2)%p
 g1=2*(1-ip(u))%p;g2=2*(1-ip(v))%p;g12=(1-ip(u)-ip(v)+ip(u-v))%p
 D=(g1*g2-g12*g12)%p
 if not D:p+=4*N;continue
 s=(g1*g2-g12*g2)*inv(2*D)%p;t=(g1*g2-g12*g1)*inv(2*D)%p;al=[(1-s-t)%p,s,t]
 rho2=(al[0]+al[1]*ip(u)+al[2]*ip(v))%p
 ro=sqrt_mod(rho2,p,all_roots=True)
 if len(ro)!=2:p+=4*N;continue
 break
else:raise AssertionError("no prime")
print("FIELD",p,z,I,al,rho2,ro,flush=True)
C=[(aa*Z[t%N]%p,aa*Z[-t%N]%p,bb*Z[k*t%N]%p,bb*Z[-k*t%N]%p) for t in range(N)]
def pt(js):return tuple(sum(al[i]*C[j%N][q] for i,j in enumerate(js))%p for q in range(4))
P=[pt((t,t+u,t+v)) for t in range(N)]+[pt((t+u+v,t+v,t+u)) for t in range(N)]
assert len(set(P))==2*N
# sphere rational pole stereographic of (1,1/41,1/59)
from fractions import Fraction as F
w=[F(17,100),F(4,5),F(31,100)];r=sum(x*x for x in w);NX=[2*x/(1+r) for x in w]+[(r-1)/(1+r)]
rmod=lambda x:int(x.numerator)*inv(x.denominator)%p
nn=[rmod(x) for x in NX];nc=[(nn[0]+I*nn[1])%p,(nn[0]-I*nn[1])%p,(nn[2]+I*nn[3])%p,(nn[2]-I*nn[3])%p]
Pole=[tuple(c*Z[(f*j)%N]*ro[0]%p for c,f in zip(nc,(1,-1,k,-k))) for j in range(N)]
def d3(a,b,c):
 return (a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]))%p
def normal(I):
 arr=[tuple((y-x)%p for x,y in zip(P[I[0]],P[i])) for i in I[1:]]
 n=[((-1)**j*d3(*[r[:j]+r[j+1:] for r in arr]))%p for j in range(4)]
 return tuple(n),(-sum(x*y for x,y in zip(n,P[I[0]])))%p
def trans(I,j):return tuple(sorted((x//N)*N+(x%N+j)%N for x in I))
def canonical(I):
 typ=I[0]//N
 return I==min(trans(I,-j%N) for j in I if j//N==typ)
bad_aff=[];bad_pole=[];modes={};checks=0;time0=time.time()
for numU in range(5):
 numD=4-numU
 if numU:
  seq=((0,*U,*D) for U in it.combinations(range(1,N),numU-1) for D in it.combinations(range(N,2*N),numD))
 else:seq=((N,*D) for D in it.combinations(range(N+1,2*N),3))
 cc=0;bbad=0;bp=0
 for J in seq:
  if not canonical(J):continue
  cc+=1;normalv,c=normal(J)
  if not any(normalv):
   bbad+=1
   if len(bad_aff)<20:bad_aff.append(J)
   continue
  x,y,z1,w1=normalv
  for j,(a1,b1,c1,d1) in enumerate(Pole):
   s0=(x*a1+y*b1+z1*c1+w1*d1)%p
   if (c+s0)%p==0 or (c-s0)%p==0:
    bp+=1
    if len(bad_pole)<20:bad_pole.append((J,j,int((c+s0)%p==0),int((c-s0)%p==0)))
   checks+=2
 modes[numU]=[cc,bbad,bp]
 print(numU,modes[numU],time.time()-time0,flush=True)
assert sum(v[0] for v in modes.values())*N==comb(2*N,4)
print(json.dumps({"prime":p,"zeta":z,"imag":I,"alpha":al,"rho2":rho2,"rho_roots":list(map(int,ro)),"pole":list(map(str,NX)),"modes":modes,"checks":checks,"bad_aff":bad_aff,"bad_pole":bad_pole},sort_keys=True))
