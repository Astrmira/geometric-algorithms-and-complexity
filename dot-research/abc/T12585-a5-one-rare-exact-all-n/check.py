from fractions import Fraction as F
from math import lcm
import json
checks=0
def eq(a,b):global checks;assert a==b,(a,b);checks+=1
def ge(a,b):global checks;assert a>=b,(a,b);checks+=1
def gt(a,b):global checks;assert a>b,(a,b);checks+=1
def E(a):
 i=a.numerator//a.denominator;b=a-i
 return i+(b**3*E(1/b) if b else 0)
def mix(X,Y,w):return [[w*X[i][j]+(1-w)*Y[i][j] for j in range(3)] for i in range(3)]

def setup(n,j,s,lam,D,P,k,extra=1):
 B=1-D;a0=F(1,n);c=2*a0*(n-1);C0=a0*(1-a0);f=(n-1)*lam;p=P/k;o=1-s-p;delta=p/k
 A=P*D/s;G0=c*lam*P*A;x0=(1-s)*G0/(c*s);dO=2*x0/k**3;dS=(D*delta-o*dO)/s
 if dS<=0 or o<=0:return None
 cs=n*delta;pL=p-j*cs;cHS=f*pL;cHO=(1-f)*pL;cSO=s-cHS
 cOO=(o-(n-2)*cHS-(n-1)*(cHO+cSO)-(n-1-j)*cs)/n
 if min(cHS,cHO,cSO,cOO,pL,cs)<=0:return None
 K=F(k,n)-j
 if K.denominator!=1 or K<=0:return None
 K=int(K);T=extra*lcm((pL/(2*K)).denominator,cHS.denominator,cHO.denominator,cSO.denominator,cOO.denominator,cs.denominator,s.denominator)
 N=int(cs*T);gt(N,1);eq(N%2,0);eq(F(N,T),cs);eq(pL*T,K*N)
 eq(cHS+cHO+cSO+cOO+cs,a0+delta);eq(cHS+cHO+cSO+cOO,a0-(n-1)*delta)
 eq((n-2)*cHS+(n-1)*(cHO+cSO)+(n-1-j)*cs+n*cOO,o)
 rs=[a0+B/k,a0+dS,a0+dO];pi=[p,s,o];eq(sum(pi[i]*rs[i] for i in range(3)),a0+delta)
 zS=a0-dS-(n-2)*dO;zO=a0-(n-1)*dO;zR=a0+B/k
 return dict(n=n,j=j,s=s,lam=lam,D=D,B=B,P=P,k=k,p=p,o=o,delta=delta,a0=a0,c=c,C0=C0,f=f,A=A,G0=G0,x0=x0,dO=dO,dS=dS,cHS=cHS,cHO=cHO,cSO=cSO,cOO=cOO,cs=cs,pL=pL,T=T,N=N,rs=rs,pi=pi,zS=zS,zO=zO,zR=zR,K=K)
def variant(b,x,split,q=1):
 n=b['n'];j=b['j'];s=b['s'];h=b['B'];k=b['k'];p=b['p'];o=b['o'];delta=b['delta'];a0=b['a0'];dO=b['dO'];dS=b['dS'];cHS=b['cHS'];cHO=b['cHO'];cSO=b['cSO'];cOO=b['cOO'];rs=b['rs'];pi=b['pi'];zS=b['zS'];zO=b['zO'];zR=b['zR'];f=b['f'];cs=b['cs'];K=b['K'];T=b['T'];N=b['N']
 prim=[(cHS,[zS,a0+dS,(n-2)*(a0+dO)]),(cHO,[zO,F(0),(n-1)*(a0+dO)]),(cSO,[F(0),a0-(n-1)*x,(n-1)*(a0+x)]),(cOO,[F(0),F(0),F(1)])]
 m=f*split*K;floor=m.numerator//m.denominator;rho=m-floor
 W1=h/k+dS+(n-2)*dO;W2=h/k+(n-1)*dO
 y0=(floor*W1+(split*K-floor)*W2)/split;y1=y0+(W1-W2)/split
 n1=int(rho*N);n0=N-n1;eq(F(n1,N),rho)
 # Physical short H mass contains j full-margin H primaries plus OTHER H columns' tails.
 raw=[(cnt,j*zR+y,(n-1-j)*a0+(n-1-j)*dO) for cnt,y in [(n0,y0),(n1,y1)] if cnt]
 caps=[(cnt,1-H-O,H,O) for cnt,H,O in raw]
 if min(cap for cnt,cap,H,O in caps)<=0:return None
 WS=cSO*(dS+(n-1)*x);WO=(n-1)*cSO*(dO-x)+n*cOO*dO
 totcap=sum(cnt*cap for cnt,cap,H,O in caps)/T;eq(totcap,WS+WO);gt(totcap,0)
 factor=sum(cnt*cap*cap for cnt,cap,H,O in caps)/(T*totcap)**2
 Bmat=[[q*pi[i] if i==j0 else F(0) for j0 in range(3)]for i in range(3)]
 for count,row in prim:
  eq(sum(row),1)
  for i in range(3):
   for jj in range(3):Bmat[i][jj]+=count*row[i]*row[jj]
 for cnt,cap,H,O in caps:
  Y=[H,cap*WS/totcap,O+cap*WO/totcap];eq(sum(Y),1)
  for i in range(3):
   for jj in range(3):Bmat[i][jj]+=F(cnt,T)*Y[i]*Y[jj]
 for i in range(3):eq(sum(Bmat[i]),pi[i]*(q+rs[i]))
 EH=(cHS*(zS*zS+W1*W1/split)+cHO*(zO*zO+W2*W2/split)+j*cs*zR*zR)/p
 ES=(cHS*(a0+dS)**2+cSO*((a0-(n-1)*x)**2+(dS+(n-1)*x)**2*factor))/s
 EO=(((n-2)*cHS+(n-1)*cHO)*(a0+dO)**2+(n-1)*cSO*((a0+x)**2+(dO-x)**2*factor)+n*cOO*(a0*a0+dO*dO*factor)+(n-1-j)*cs*(a0*a0+dO*dO))/o
 rawHtail=(cHS*W1*W1+cHO*W2*W2)/split
 cross=sum(F(cnt,T)*(H*H-j*zR*zR) for cnt,cap,H,O in caps)
 eq(Bmat[0][0],q*p+cHS*zS*zS+cHO*zO*zO+j*cs*zR*zR+cross)
 eq(Bmat[0][0]-(q+EH)*p,cross-rawHtail)
 F_j=(j+h)**2-j
 return dict(e=[EH,ES,EO],B=Bmat,x=x,split=split,caps=caps,cross=cross,rawHtail=rawHtail)
def feasible(b,q=1):
 x0=b['x0'];k=b['k'];V=[]
 for split in [1,2]:
  vv=[variant(b,x0*a/k**3,split,q) for a in [F(1,2),F(3,2)]]
  if None in vv:return None
  D=[v['e'][1]-v['e'][2] for v in vv]
  if not D[0]>0>D[1]:return None
  w=-D[1]/(D[0]-D[1]);gt(w,0);gt(1,w)
  e=[w*vv[0]['e'][i]+(1-w)*vv[1]['e'][i] for i in range(3)];eq(e[1],e[2]);B=mix(vv[0]['B'],vv[1]['B'],w)
  V.append(dict(vv=vv,e=e,B=B,w=w))
 D=[v['e'][0]-v['e'][1] for v in V]
 if not D[0]>0>D[1]:return None
 w=-D[1]/(D[0]-D[1]);gt(w,0);gt(1,w)
 es=[w*V[0]['e'][i]+(1-w)*V[1]['e'][i] for i in range(3)];eq(es[0],es[1]);eq(es[1],es[2]);e=es[0]
 B=mix(V[0]['B'],V[1]['B'],w);pi=b['pi'];rs=b['rs'];mu=q+b['a0']+b['delta'];m=[pi[i]*(q+rs[i]) for i in range(3)]
 C=[[m[i]*m[j]/mu+(q+e)*(pi[i]*(i==j)-pi[i]*pi[j])-B[i][j] for j in range(3)] for i in range(3)]
 for i in range(3):eq(sum(C[i]),0)
 det=C[0][0]*C[1][1]-C[0][1]**2
 if min(C[0][0],C[1][1],det)<=0:return None
 return dict(V=V,w=w,e=e,B=B,C=C,det=det)


from random import Random
import sympy as sy
rng=Random(2027010200)
stats=dict(symbolic_identities=0,scalar_branch_tests=0,interior_exclusions=0,cubic_brackets=0,strict_physical_banks=0,physical_full_scores=0)
m,t,d=sy.symbols('m t d');D=1-m;A=m+2*t;Fs=(m+t)**2-t
V1=4*D*m*A-4*D**2*Fs;V2=m*m*A*A/Fs;ts=m*m/D+sy.Rational(1,2)
def se(a,b):eq(sy.simplify(a-b),0);stats['symbolic_identities']+=1
se(V2-V1,(m*A-2*D*Fs)**2/Fs)
se(sy.diff(V2,m),2*m*(m+t)*(m+2*t)*(m*m+2*m*t+2*t*t-2*t)/Fs**2)
se(sy.diff(V1,t),4*D*(2*m*m+D-2*D*t))
se(V1.subs(t,ts),5*m*m-2*m+1)
se((1-2*D*Fs/(m*A)).subs(t,ts),-(m-1)**2*(2*m-1)/(2*m*(m*m+1)))
j=sy.symbols('j');f=d*(1-d)**2*(2*j+1-d)-j*(j-1)*d*d
se(sy.diff(f,d),2*j+1-2*(j*j+3*j+3)*d+3*(2*j+3)*d*d-4*d*d*d)
se(sy.diff(f,d,2).subs(d,sy.Rational(1,2)),-2*j*j)
se(sy.diff(f,d).subs(d,sy.Rational(1,2)),-j*j+j/2-sy.Rational(1,4))
d2=(11-sy.sqrt(73))/8
se(sy.diff(f,d).subs({j:1,d:d2}),0);se(4*f.subs({j:1,d:d2}),(827-73*sy.sqrt(73))/128)

for n in range(2,80):
 for _ in range(150):
  m=F(rng.randrange(1,256),256);D=1-m;th=F(rng.randrange(0,40*(n-1)+1),40)
  A=m+2*th
  if th<=D:
   Fs=m*m/(1-th);ge(F(32,27),(m+2*th)**2*(1-th))
  else:
   Fs=(m+th)**2-th;ge(Fs,m)
   ge(m*m+2*m*th+2*th*th-2*th,m*m)
  t0=1-2*D*Fs/(m*A);amax=m*m/Fs
  if t0>=0:
   astar=amax*(1-t0*t0);V=4*D*m*A-4*D*D*Fs
   eq(astar*A*A,V)
   eq(astar*V,4*D*D*m*m*(1+t0)**2)
   at=amax*F(rng.randrange(1,33),32)
   if at<=astar:ge(V,at*A*A)
   else:
    ge(t0*t0,1-at*Fs/(m*m))
    ge(V*at,4*D*D*m*m*(1+t0)**2)
  else:
   V=m*m*A*A/Fs;at=amax*F(rng.randrange(1,33),32);ge(V,at*A*A)
  stats['scalar_branch_tests']+=1
 for m in [F(i,128) for i in range(1,128)]:
  th=m*m/(1-m)+F(1,2);F0=(m+th)**2-th;A0=m+2*th
  tv=1-2*(1-m)*F0/(m*A0)
  if m>F(1,2):gt(0,tv)
  else:ge(F(5,4),5*m*m-2*m+1)
  stats['interior_exclusions']+=1

# Exact rational bisection of unique D root, confirm strict architecture
# admissibility and physical positive dominated-fair bank near the sharp root.
for n in range(2,31):
 j=n-1;a0=F(1,n);C0=a0*(1-a0);c=2*(1-a0)
 def df(D):return 2*n-1-2*(n*n+n+1)*D+3*(2*n+1)*D*D-4*D**3
 lo=F(0);hi=F(1,2);gt(df(lo),0);gt(0,df(hi))
 for _ in range(70):
  mid=(lo+hi)/2
  if df(mid)>0:lo=mid
  else:hi=mid
 D=(lo+hi)/2;B=1-D;A=B*(B+2*j);G=A+j*(j-1);tstar=1-2*D*G/A
 gt(tstar,0);gt(1,tstar)
 V=4*D*A-4*D*D*G
 ge(V,F(128,81));stats['cubic_brackets']+=1
 t=tstar*F(999,1000);s=F(1,3*n);lam=s*(1+t)
 low=max((B*B/2+2*j*B)/(c*(1+t)*D),G/(n*C0*(1-t*t)));high=A/(c*(1+t)*D);gt(high,low);P=(low+high)/2
 k=100000*n*((n-1)*lam).denominator
 st=setup(n,j,s,lam,D,P,k,2);assert st
 for q in (1,2,10000):
  R=feasible(st,q);assert R
  gt(R['e']-E(a0+st['delta']),0);stats['strict_physical_banks']+=1
  for w in [[1,0,0],[0,1,0],[0,0,1],[1,-2,5],[-6,3,-1],[1,2,3]]:
   ge(sum(R['C'][i][j0]*w[i]*w[j0] for i in range(3) for j0 in range(3)),0);stats['physical_full_scores']+=1
print(json.dumps(dict(stats=stats,checks=checks),sort_keys=True))
