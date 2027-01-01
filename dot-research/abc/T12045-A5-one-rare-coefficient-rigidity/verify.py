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
def setup(n,s,lam,h,P,k,extra=1):
 a0=F(1,n);c=2*a0*(n-1);C0=a0*(1-a0);f=(n-1)*lam
 p=P/k;o=1-s-p;delta=p/k;A=P*(1-h)/s;g0=c*lam*P*A;x0=(1-s)*g0/(c*s)
 dO=2*x0/k**3;dS=(delta-p*h/k-o*dO)/s
 if dS<=0 or p<=0 or o<=0:return None
 cHS=f*p;cHO=(1-f)*p;cSO=s-cHS;cOO=(1-n*s-n*(1-f)*p)/n
 if min(cHS,cHO,cSO,cOO)<=0:return None
 T=extra*lcm((p/(2*k)).denominator,cHS.denominator,cHO.denominator,cSO.denominator,cOO.denominator,s.denominator)
 N=int(delta*T);eq(F(N,T),delta);eq(cHS+cHO+cSO+cOO,a0);eq((n-2)*cHS+(n-1)*(cHO+cSO)+n*cOO,o)
 rs=[a0+h/k,a0+dS,a0+dO];pi=[p,s,o];eq(sum(pi[i]*rs[i] for i in range(3)),a0+delta)
 zS=a0-dS-(n-2)*dO;zO=a0-(n-1)*dO
 return dict(n=n,s=s,lam=lam,h=h,P=P,k=k,p=p,o=o,delta=delta,a0=a0,c=c,C0=C0,f=f,A=A,g0=g0,x0=x0,dO=dO,dS=dS,cHS=cHS,cHO=cHO,cSO=cSO,cOO=cOO,T=T,N=N,rs=rs,pi=pi,zS=zS,zO=zO)
def variant(b,x,split,q=1):
 n=b['n'];s=b['s'];lam=b['lam'];h=b['h'];P=b['P'];k=b['k'];p=b['p'];o=b['o'];delta=b['delta'];a0=b['a0'];dO=b['dO'];dS=b['dS'];cHS=b['cHS'];cHO=b['cHO'];cSO=b['cSO'];cOO=b['cOO'];N=b['N'];rs=b['rs'];pi=b['pi'];zS=b['zS'];zO=b['zO'];f=b['f']
 prim=[(cHS,[zS,a0+dS,(n-2)*(a0+dO)]),(cHO,[zO,F(0),(n-1)*(a0+dO)]),(cSO,[F(0),a0-(n-1)*x,(n-1)*(a0+x)]),(cOO,[F(0),F(0),F(1)])]
 YH=h+k*(f*(dS+(n-2)*dO)+(1-f)*(n-1)*dO)
 YS=cSO*(dS+(n-1)*x)/delta;YO=((n-1)*cSO*(dO-x)+n*cOO*dO)/delta
 if not (0<YH<1 and 0<=YS<=1 and 0<=YO<=1):return None
 eq(YH+YS+YO,1)
 tails=[YH,YS,YO];B=[[q*pi[i] if i==j else F(0) for j in range(3)] for i in range(3)]
 for count,row in prim+[(delta,tails)]:
  eq(sum(row),1);ge(min(row),0)
  for i in range(3):
   for j in range(3):B[i][j]+=count*row[i]*row[j]
 for i in range(3):eq(sum(B[i]),pi[i]*(q+rs[i]))
 EH=f*(zS*zS+(h/k+dS+(n-2)*dO)**2/split)+(1-f)*(zO*zO+(h/k+(n-1)*dO)**2/split)
 ES=(cHS*(a0+dS)**2+cSO*((a0-(n-1)*x)**2+(dS+(n-1)*x)**2/N))/s
 EO=(((n-2)*cHS+(n-1)*cHO)*(a0+dO)**2+(n-1)*cSO*((a0+x)**2+(dO-x)**2/N)+n*cOO*(a0*a0+dO*dO/N))/o
 return dict(e=[EH,ES,EO],B=B,x=x,split=split,tails=tails,prim=prim)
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
stats=dict(true_banks=0,true_variant_checks=0,physical_identity_checks=0,near_boundary_scores=0,irregular_tables=0,irregular_multihigh_rows=0,irregular_low_types=0)
def scalars(b,V):
 n=b['n'];a0=b['a0'];p=b['p'];k=b['k'];dS=b['dS'];dO=b['dO'];h=b['h'];s=b['s'];o=b['o'];delta=b['delta'];N=b['N'];f=b['f'];zS=b['zS'];zO=b['zO']
 cHS=b['cHS'];cHO=b['cHO'];cSO=b['cSO'];cOO=b['cOO'];x=V['x'];split=V['split']
 Hlin=cHS*(zS-a0)+cHO*(zO-a0)
 QH=cHS*(zS-a0)**2+cHO*(zO-a0)**2
 Llin=cHS*dS+((n-2)*cHS+(n-1)*cHO)*dO
 eq(Hlin,-Llin)
 QL=cHS*dS*dS+((n-2)*cHS+(n-1)*cHO)*dO*dO+cSO*((n-1)**2+n-1)*x*x
 SH=cHS*(h/k+dS+(n-2)*dO)**2/split+cHO*(h/k+(n-1)*dO)**2/split
 SL=cSO*(dS+(n-1)*x)**2/N+(n-1)*cSO*(dO-x)**2/N+n*cOO*dO*dO/N
 Tmass=delta*V['tails'][0];Btail=delta*V['tails'][0]**2
 eq(p*(V['e'][0]-a0*a0),2*a0*Hlin+QH+SH)
 eq(s*(V['e'][1]-a0*a0)+o*(V['e'][2]-a0*a0),2*a0*Llin+QL+SL)
 eq(Tmass,p*h/k-Hlin)
 SqW=cHS*(h/k+dS+(n-2)*dO)**2+cHO*(h/k+(n-1)*dO)**2
 eq(SqW,p*(h/k)**2-2*h/k*Hlin+QH);ge(SqW,SH)
 eq(Btail,Tmass*Tmass/delta)
 stats['true_variant_checks']+=1
 return [Hlin,QL,QH,SL,SH,Tmass,Btail,SqW]
for n in [2,3,4,5,8,16]:
 a0=F(1,n);C0=a0*(1-a0);c=2*a0*(n-1);A=2*n-1
 lo=F(0);hi=F(1)
 for _ in range(28):
  mid=(lo+hi)/2
  if 1-A*mid-2*mid*mid>0:lo=mid
  else:hi=mid
 # Rational approximant within 1/10000 keeps physical width finite.
 t=F(round((lo+hi)*5000),10000);s=F(1,3*n);lam=s*(1+t);f=(n-1)*lam
 h0=1-(1-t)/(2*n);h=h0+F(1,100000*n*n)
 r=(c*(1+t)*(1-h)+C0*(1-t*t))/2;P=h*h/r
 k=10000000*f.denominator
 b=setup(n,s,lam,h,P,k);assert b
 for q in [1,2,10000]:
  rr=feasible(b,q);assert rr;delta=b['delta'];pi=b['pi'];rs=b['rs'];p=b['p'];ef=q+rr['e'];g=rr['e']-a0*a0;B=rr['B'];Fmat=rr['C']
  VV=[]
  for V in rr['V']:
   W=[scalars(b,vv) for vv in V['vv']];z=V['w']
   VV.append([z*W[0][i]+(1-z)*W[1][i] for i in range(8)])
  z=rr['w'];Hlin,QL,QH,SL,SH,Tmass,Btail,SqW=[z*VV[0][i]+(1-z)*VV[1][i] for i in range(8)]
  eq((1-p)*g,-2*a0*Hlin+QL+SL);eq(p*g,2*a0*Hlin+QH+SH)
  eq(g,QL+SL+QH+SH);eq(Tmass,p*h/k-Hlin)
  eq(SqW,p*(h/k)**2-2*h/k*Hlin+QH);ge(SqW,SH)
  # Actual covariance identities, with no prescribed diagonal shortcut.
  mu=q+a0+delta;m=[pi[i]*(q+rs[i]) for i in range(3)]
  C_H=(q+rs[0])**2/mu-ef
  eq(Fmat[0][0],p*p*C_H+SH-Btail) # J_H=0 in these actual banks
  v=[F(0),b['dS']/delta,b['dO']/delta];w=[F(1),F(0),F(0)]
  D=sum(pi[i]*v[i] for i in range(3))
  MV=sum(m[i]*v[i] for i in range(3));MW=m[0]
  vv=sum(Fmat[i][j]*v[i]*v[j] for i in range(3) for j in range(3));ww=Fmat[0][0];vw=sum(v[i]*Fmat[i][0] for i in range(3))
  cross=sum(B[i][j]*v[i]*v[j] for i in range(3) for j in range(3))-ef*sum(pi[i]*v[i]*v[i] for i in range(3))
  ge(cross,0);eq(vv,MV*MV/mu-ef*D*D-cross)
  BVW=sum(v[i]*B[i][0] for i in range(3));eq(vw,MV*MW/mu-ef*D*p-BVW)
  ge(vv*ww,vw*vw);gt(vv,0);gt(ww,0)
  # Rational near-boundary aggregate rigidity controls at strict params.
  ge(F(1,1000),abs(vv-C0*D*D));ge(F(1,1000),abs(ww/delta-P*(C0-h*h/P)))
  ge(F(1,1000),cross)
  ge(F(1,100),abs(vw*vw/delta-C0*C0*D*D*P*t*t))
  stats['near_boundary_scores']+=1;stats['true_banks']+=1
# Independent irregular physical main/tail tables, no fairness or PSD presumed.
rng=Random(6182)
for n in [2,3,4,6]:
 for trial in range(8):
  a0=F(1,n);T=n*200;N=4;hc=12;dH=F(1,20)
  wt=[rng.randint(1,20) for _ in range(T-hc)];ds=[dH]*hc+[F(N-hc*dH)*v/sum(wt) for v in wt]
  eq(sum(ds),N)
  # force several multiple-high rows; scramble the other columns.
  ids=list(range(T));prefix=ids[:min(2*n,hc)];tail=ids[len(prefix):];rng.shuffle(tail);ids=prefix+tail
  prim=[];xs=[None]*T
  for k in range(0,T,n):
   col=ids[k:k+n];neg=rng.choice(col)
   xx={j:ds[j]/(2+rng.randrange(5)) for j in col if j!=neg}
   xx[neg]=-sum(xx.values())
   row=[(j,a0+xx[j]) for j in col];eq(sum(z for j,z in row),1)
   for j,z in row:gt(z,0);ge(a0+ds[j],z);xs[j]=xx[j]
   prim.append(row)
  tails=[(j,(ds[j]-xs[j])/N) for j in range(T) if ds[j]>xs[j]]
  eq(sum(s for j,s in tails),1)
  rows=[[(j,F(1))] for j in range(T)]+prim+[tails[:] for _ in range(N)]
  mass=[F(0)]*T;en=[F(0)]*T;JH=F(0);mult=0;Bh=F(0);StH=F(0);StL=F(0)
  for idx,row in enumerate(rows):
   eq(sum(s for j,s in row),1);eq(len(set(j for j,s in row)),len(row))
   for j,z in row:mass[j]+=z;en[j]+=z*z
   hi=[z for j,z in row if j<hc];Y=sum(hi)
   if T<=idx<T+len(prim) and len(hi)>=2:
    mult+=1;JH+=Y*Y-sum(z*z for z in hi)
   if idx>=T+len(prim):
    Bh+=Y*Y;StH+=sum(z*z for j,z in row if j<hc);StL+=sum(z*z for j,z in row if j>=hc)
  for j in range(T):eq(mass[j],1+a0+ds[j])
  Hlin=sum(xs[:hc]);Llin=sum(xs[hc:]);eq(Hlin,-Llin)
  QH=sum(x*x for x in xs[:hc]);QL=sum(x*x for x in xs[hc:])
  eq(sum(z-1-a0*a0 for z in en[:hc]),2*a0*Hlin+QH+StH)
  eq(sum(z-1-a0*a0 for z in en[hc:]),2*a0*Llin+QL+StL)
  eq(sum((ds[j]-xs[j])**2 for j in range(hc)),hc*dH*dH-2*dH*Hlin+QH)
  ge(sum((ds[j]-xs[j])**2 for j in range(hc)),StH)
  eq(Bh,(hc*dH-Hlin)**2/N);ge(JH,0);gt(mult,0);gt(JH,0)
  stats['irregular_tables']+=1;stats['irregular_multihigh_rows']+=mult;stats['irregular_low_types']+=T-hc
print(json.dumps(dict(stats=stats,checks=checks),separators=(',',':')))
