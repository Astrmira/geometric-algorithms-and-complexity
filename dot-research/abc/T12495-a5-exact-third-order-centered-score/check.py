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
rng=Random(2027010147)
stats=dict(optimized_parameter_n=0,physical_psd_banks=0,signed_cross_controls=0,signed_psd_cauchy=0,weighted_L1_controls=0,exact_expansion=0,strict_rational_intervals=0)
# Symbolic all-n identities, independent of finite diagnostics.
n=sy.symbols('n');j=n-1;D=(2*n-3)/(2*n*n);B=1-D;A=B*(B+2*j);G=A+j*(j-1)
t=sy.factor(1-2*D*G/A);num,den=sy.fraction(t);nn=sy.symbols('u')
eq(sy.Poly(num.subs(n,nn+2),nn).all_coeffs(),[8,104,528,1360,1933,1470,483])
x=sy.symbols('x')
exp=4-8*x+13*x*x-29*x**3+23*x**4+24*x**5-sy.Rational(135,2)*x**6+54*x**7-sy.Rational(81,4)*x**8
eq(sy.expand((4*D*A-4*D*D*G).subs(n,1/x)-exp),0)
qpoly=2-2*x+sy.Rational(9,4)*x*x-5*x**3
eq(sy.Poly(sy.expand(exp-qpoly**2),x).rem(sy.Poly(x**4,x)).as_expr(),0)
qfull=2-3*x+3*x*x-6*x**3
eq(sy.Poly(sy.expand(exp*(1-x)-qfull**2),x).rem(sy.Poly(x**4,x)).as_expr(),0)
for n in range(2,401):
 j=n-1;D=F(2*n-3,2*n*n);B=1-D;A=B*(B+2*j);G=A+j*(j-1);t=1-2*D*G/A
 gt(D,0);gt(1,D);gt(t,0);gt(1,t)
 den=n*n*(2*n*n-2*n+3)*(4*n**3-2*n*n-2*n+3)
 num=8*n**6+8*n**5-32*n**4+16*n**3+45*n*n-54*n+27
 eq(t,F(num,den))
 x=F(1,n);v2=4*D*A-4*D*D*G
 eq(v2,4-8*x+13*x*x-29*x**3+23*x**4+24*x**5-F(135,2)*x**6+54*x**7-F(81,4)*x**8)
 # Explicit rational enclosures ensure actual lower has exact third term.
 if n>=4:
  qq=2-2*x+F(9,4)*x*x-5*x**3
  lo=qq-8*x**4;hi=qq+8*x**4
  ge(lo,0);ge(v2,lo*lo);ge(hi*hi,v2)
  qu=2-3*x+3*x*x-6*x**3
  lo=qu-8*x**4;hi=qu+8*x**4
  ge(lo,0);ge(v2*(1-x),lo*lo);ge(hi*hi,v2*(1-x))
 stats['exact_expansion']+=1
 stats['optimized_parameter_n']+=1
# Actual compressed physical strict banks near the new optimized boundary.
for n in range(2,31):
 j=n-1;D=F(2*n-3,2*n*n);B=1-D;A=B*(B+2*j);G=A+j*(j-1);a0=F(1,n);C0=a0*(1-a0);c=2*(1-a0)
 tstar=1-2*D*G/A;t=tstar*(1-F(1,n**6));s=F(1,3*n);lam=s*(1+t)
 lo=max((B*B/2+2*j*B)/(c*(1+t)*D),G/(n*C0*(1-t*t)));hi=A/(c*(1+t)*D)
 gt(hi,lo);P=(lo+hi)/2;gt(P,lo);gt(hi,P);stats['strict_rational_intervals']+=1
 target=4*D*A-4*D*D*G
 true=(c*(1+t))**2*P*D*D/(n*C0)
 ge(target,true);ge(F(8,n**4),target-true)
 k=100000*n*((n-1)*lam).denominator
 for attempt in range(10):
  st=setup(n,j,s,lam,D,P,k,2);assert st
  allR=[feasible(st,q) for q in (1,2,10000)]
  if all(allR):break
  k*=10
 assert all(allR)
 for q,R in zip((1,2,10000),allR):
  gt(R['e']-E(a0+st['delta']),0)
  pi=st['pi'];rs=st['rs'];mass=[pi[i]*(q+rs[i]) for i in range(3)];marg=q+a0+st['delta'];energy=q+R['e']
  Bmat=R['B'];Fmat=R['C']
  Cij=[[(q+rs[i])*(q+rs[j0])/marg-energy for j0 in range(3)] for i in range(3)]
  cap=max(abs(v) for row in Cij for v in row)
  def form(M,a,b):return sum(a[i]*M[i][j0]*b[j0] for i in range(3) for j0 in range(3))
  def cross(a,b):return form(Bmat,a,b)-energy*sum(pi[i]*a[i]*b[i] for i in range(3))
  for _ in range(9):
   w=[F(rng.randrange(1,10),10*n),F(rng.randrange(1,10),10),F(rng.randrange(1,10),10)]
   u=[z*z for z in w];r=[u[i]-w[i]/n for i in range(3)]
   ar=[abs(z) for z in r];mr=sum(pi[i]*ar[i] for i in range(3))
   ge(cross(ar,ar),abs(cross(r,r)))
   ge(cap*mr*mr,cross(ar,ar));ge(cap*mr*mr,abs(sum(pi[i]*pi[j0]*r[i]*r[j0]*Cij[i][j0] for i in range(3) for j0 in range(3))))
   eq(form(Fmat,r,r),sum(pi[i]*pi[j0]*r[i]*r[j0]*Cij[i][j0] for i in range(3) for j0 in range(3))-cross(r,r))
   ge(form(Fmat,r,r),0);ge(2*cap*mr*mr,form(Fmat,r,r))
   ge(form(Fmat,r,r)*form(Fmat,w,w),form(Fmat,r,w)**2)
   eq(form(Fmat,u,w),form(Fmat,r,w)+form(Fmat,w,w)/n)
   stats['signed_cross_controls']+=1;stats['signed_psd_cauchy']+=1
  stats['physical_psd_banks']+=1

# Exact centered score identities on arbitrary retained/excluded budget
# configurations. Excluded categories are absent from type scores, low
# categories have w<=zeta/A. Full unretained budget may be anywhere.
for n in range(2,160):
 for t in range(100):
  eps=F(1,100*n*n);A=F(3,2);zeta=F(1,20*n)
  weights=[F(rng.randrange(1,25),24) for i in range(5)]+[zeta/A*F(rng.randrange(1,17),16) for i in range(5)]
  vals=[rng.randrange(1,11) for i in range(11)];total=sum(vals)
  m=[F(v,total) for v in vals]; # last budget belongs to excluded types
  p=[m[i]*eps/(A*weights[i]) for i in range(10)]
  d=[A*eps*w for w in weights]
  eq(sum(p[i]*d[i] for i in range(10)),eps*eps*(1-m[-1]))
  r=[w*w-w/n for w in weights]
  center=sum(p[i]*abs(r[i]) for i in range(10))/eps
  expr=sum(m[i]*abs(weights[i]-F(1,n)) for i in range(10))/A
  eq(center,expr)
  medium=sum(m[:5]);mu=sum(m[i]*weights[i] for i in range(5))
  l1=sum(m[i]*abs(n*weights[i]-1) for i in range(5))
  eq(l1,n*mu+medium-2*sum(m[i]*min(n*weights[i],1) for i in range(5)))
  ge((l1/n+(1-medium)*(zeta/A+F(1,n)))/A,center)
  stats['weighted_L1_controls']+=1
print(json.dumps(dict(stats=stats,checks=checks),sort_keys=True))
