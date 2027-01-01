import sympy as S
import random,json,math
from fractions import Fraction as F
checks=0
def eq(a,b):
 global checks
 assert a==b,(a,b)
 checks+=1
def ge(a,b):
 global checks
 assert a>=b,(a,b)
 checks+=1
def gt(a,b):
 global checks
 assert a>b,(a,b)
 checks+=1
n,m,a,b,R,t,k,d,u,v,q,H,A,Ag=S.symbols('n m a b R t k d u v q H A Ag')
K=n*a*a+b*b
zero=lambda z:eq(S.factor(z),0)
zero(((1-u)**2+(1-v)**2-(u-v)**2)-2*(1-u)*(1-v))
zero((((a/R)**2-K+2*b*(1-a/R)-(1-a/R)**2)-n*a*a*(2/R-n-1)).subs(b,1-n*a))
zero(((k-n)*a*a+(a*t/R)**2-(d*a-a*t/R)**2-d*a*a*(2*t/R-d-1)).subs(k,n-d))
expr=d*a*a*(2*t/R-d-1)-n*a*a*(2/R-n-1)*(t-R)/(1-R)
target=a*a*(2/R-n-1)*k*(R*(n+d+1)-(d+1))/((n+1)*(1-R))
zero((expr.subs(t,(d+1)/(n+1))-target).subs(k,n-d))
zero(-q*H*H+(q*H+a*A)**2/(q+a)-a*A*A+q*a/(q+a)*(H-A)**2)
zero(a/R-1-(a-R)/a-(R-a)**2/(a*R))
zero((n*a*a*(2/R-n-1)*R/(1-R)).subs(R,2/(n+2))-2*a*a)
# Exact all-n,m coefficient signs after n=3+x,m=2+y
x,y=S.symbols('x y');b=1/(n*m+1);a=m*b;K=n*a*a+b*b;E0=a*K;Rs=2/(n+2);Rh=2/(n+1)
gg=Rs/a+(Rs-a)**2/(a*(Rh-Rs));gh=Rh/a
certs={}
def positive_poly(name,f):
 num,den=S.fraction(S.factor(f));pn=S.Poly(S.expand(num.subs({n:3+x,m:2+y})),x,y);pd=S.Poly(S.expand(den.subs({n:3+x,m:2+y})),x,y)
 for p in [pn,pd]:
  for co in p.coeffs():ge(co,0)
  gt(p.eval({x:0,y:0}),0)
 certs[name]={'deg':pn.degree_list(),'num_coeffs':[int(co) if co.is_integer else str(co) for co in pn.coeffs()],'den_terms':len(pd.terms())}
positive_poly('Kgg-a-5b/4',K*gg-a-S.Rational(5,4)*b)
positive_poly('Kgh-5b/4',K*gh-S.Rational(5,4)*b)
positive_poly('Rs/a-6/5',Rs/a-S.Rational(6,5))
positive_poly('cap-gap',(n+1)**2*E0-1)
zero(((n+1)**2*E0-1)*(n*m+1)**3-(n*m*m*((2*n+1)*m-3*n)+(n*n-n+1)*m-1))
zero((K/a)-(1-b+b/m))
rng=random.Random(70842)
stats=dict(parameter_banks=0,arbitrary_rows=0,vertex_rows=0,bad_vertices=0,bad_gap_vertices=0,bad_high_vertices=0,pure_vertices=0,column_charges=0,extreme_margin_columns=0,margin_banks=0,gap_banks=0,high_banks=0,extreme_margin_banks=0,aggregate_checks=0,fair_only_banks=0,max_q=0,true_uniform_psd=0,true_nonuniform_psd=0)
def setup(n,m):
 b=F(1,n*m+1);a=m*b;K=n*a*a+b*b;E0=a*K;Rs=F(2,n+2);Rh=F(2,n+1);gg=Rs/a+(Rs-a)**2/(a*(Rh-Rs));gh=Rh/a
 gt((n+1)**2*E0,1);gt(Rs,a);gt(Rh,Rs);gt(K*gg,a+5*b/4);gt(K*gh,5*b/4)
 def cap(r):
  assert r*r>=E0 and r>0
  return r if r<=Rs else Rs if r<Rh else Rh
 def par(r):
  R=cap(r);u=1-a/R;c=(1-u)**2;la=-K+2*b*u;eta=c+la-u*u
  eq(eta,n*a*a*(2/R-n-1));ge(eta,0);gt(R,F(1,n+1))
  return R,u,c,la,eta
 return a,b,K,E0,Rs,Rh,gg,gh,cap,par
def parts(total,cap):
 if total==0:yield ();return
 for j in range(min(total,cap),0,-1):
  for rest in parts(total-j,j):yield (j,)+rest
for n0 in [3,4,5,8,12,25,100]:
 for m0 in [2,3,5,10,30]:
  stats['parameter_banks']+=1
  a,b,K,e,Rs,Rh,gg,gh,cap,par=setup(n0,m0);n=n0;m=m0
  # Exact rational margin just above r0 and below a.
  lo=F(1,n+1);hi=a
  for _ in range(24):
   mid=(lo+hi)/2
   if mid*mid>=e:hi=mid
   else:lo=mid
  rmin=hi
  margins=[rmin,a,Rs,Rs+(Rh-Rs)/3,Rs+(Rh-Rs)*F(9,10),Rh, Rh*2,F(1),F(3,2),F(20),F(10000)]
  params=[par(r) for r in margins]
  def phi(s,R):return max(F(0),s-R)/(1-R)
  def objective(row,labs):
   P=F(0);Y=F(0)
   for s,i in zip(row,labs):
    R,u,c,la,eta=params[i]
    P+=c*s*s+la*s-eta*phi(s,R);Y+=u*s
   return P-Y*Y
  for den in [6,9,12]:
   for rr in parts(den,den):
    for _ in range(2):
     row=[F(j,den) for j in rr];labs=[rng.randrange(len(margins)) for j in rr]
     ge(0,objective(row,labs));stats['arbitrary_rows']+=1
     if len(row)==1:stats['pure_vertices']+=1
  # Independent actual coordinate-push decomposition to a vertex, using
  # exact branch endpoints; convexity implies one endpoint does not decrease.
  for it in range(15):
   d0=rng.randrange(3,10);raw=[rng.randrange(1,40) for _ in range(d0)]
   row=[F(t,sum(raw)) for t in raw];labs=[rng.randrange(len(margins)) for _ in row]
   boxes=[(F(0),params[i][0]) if s<=params[i][0] else (params[i][0],F(1)) for s,i in zip(row,labs)]
   while True:
    ind=[j for j,(s,(lo,hi)) in enumerate(zip(row,boxes)) if lo<s<hi]
    if len(ind)<=1:break
    i,j=ind[:2];loi,hii=boxes[i];loj,hij=boxes[j]
    dp=min(hii-row[i],row[j]-loj);dm=min(row[i]-loi,hij-row[j])
    r1=list(row);r2=list(row);r1[i]+=dp;r1[j]-=dp;r2[i]-=dm;r2[j]+=dm
    old=objective(row,labs);new1=objective(r1,labs);new2=objective(r2,labs)
    ge(max(new1,new2),old);row=r1 if new1>=new2 else r2
   ge(0,objective(row,labs));stats['vertex_rows']+=1
  # Design all bad k-threshold configurations with low thresholds and varied
  # remainder cap, including both clipped types and arbitrary high extents.
  for k in range(1,n+1):
   for it in range(12):
    labs=[rng.randrange(0,2) for _ in range(k)]
    row=[params[i][0] for i in labs];remaining=1-sum(row)
    if remaining<0:continue
    lab=rng.randrange(len(margins));R=params[lab][0]
    labs.append(lab);row.append(remaining)
    ge(0,objective(row,labs));stats['vertex_rows']+=1
    if remaining>R:
     stats['bad_vertices']+=1
     if margins[lab]>Rs and margins[lab]<Rh:stats['bad_gap_vertices']+=1
     if margins[lab]>=Rh:stats['bad_high_vertices']+=1
     d=n-k;gt(d,0);gt((F(d+1,n+1)),remaining)
     ge(0,d*a*a*(2*remaining/R-d-1)-params[lab][4]*(remaining-R)/(1-R))
  # Arbitrarily oversized full columns and q up to 100, exact charge.
  for r in margins:
   R=cap(r)
   for q in [0,1,3,100]:
    stats['max_q']=max(stats['max_q'],q)
    M=q+r
    for it in range(3):
     # compressed unit entries + genuinely fractional blocks, to cover
     # very large M without constructing astronomically many pieces.
     unitmax=int(M);units=rng.randrange(max(0,unitmax-8),unitmax+1)
     rem=M-units;den=rem.denominator;tot=int(rem*den);cols=[]
     while tot:
      j=rng.randrange(1,min(tot,den)+1);cols.append(F(j,den));tot-=j
     eq(units+sum(cols),M)
     charge=units+sum(phi(s,R) for s in cols)
     ge(q+(r-R)/(1-R),charge);stats['column_charges']+=1
     if r>1:stats['extreme_margin_columns']+=1
  # Construct arbitrary true mean-a margin distributions with extremely
  # high residual margins. This independently tests deterministic clipping
  # moment and contradiction algebra, not actual PSD realization.
  for rL in [rmin,(rmin+a)/2]:
   for j in range(2,len(margins)):
    rH=margins[j];p=(rH-a)/(rH-rL)
    gt(p,0);gt(1,p);rr=[rL,rH];pi=[p,1-p]
    eq(sum(z*r for z,r in zip(pi,rr)),a)
    for variant in [0,1]:
     if variant:
      # add third distinct high gap/high margin via convex composition
      rX=Rh if rH!=Rh else F(20)
      z=F(1,2);p2=(rX-a)/(rX-rL)
      rr=[rL,rH,rX];pi=[(p+p2)/2,(1-p)/2,(1-p2)/2]
      eq(sum(z*r for z,r in zip(pi,rr)),a)
     caps=[cap(r) for r in rr];uu=[1-a/R for R in caps]
     alpha_g=sum(z*(r-Rs)/Rs for z,r in zip(pi,rr) if Rs<r<Rh)
     alpha_h=sum(z*(r-Rh)/Rh for z,r in zip(pi,rr) if r>=Rh)
     alpha=alpha_g+alpha_h;H=-sum(z*u for z,u in zip(pi,uu))
     eq(sum(z*r/R for z,r,R in zip(pi,rr,caps)),1+alpha)
     eq(sum(z*r*u for z,r,u in zip(pi,rr,uu)),-a*alpha)
     ge(H,gg*alpha_g+gh*alpha_h);gt(b/2,alpha)
     if alpha>0:gt(K*(2*H+H*H),2*b*alpha+2*a*alpha_g+alpha*alpha)
     stats['margin_banks']+=1
     if alpha_g:stats['gap_banks']+=1
     if alpha_h:stats['high_banks']+=1
     if max(rr)>1:stats['extreme_margin_banks']+=1
     for q in [0,1,100]:
      eq(-q*H*H+(q*H+a*alpha)**2/(q+a),a*alpha*alpha-q*a/(q+a)*(H-alpha)**2)
      stats['aggregate_checks']+=1
# True fair-only improved depth-two banks, not assumed PSD. Compute actual
# reciprocal weighted score and show the cap fails directly for all sampled q.
for n,m in [(4,2),(4,3),(5,4),(8,2),(20,5)]:
 a,b,K,e0,Rs,Rh,gg,gh,cap,par=setup(n,m);l=m//2;p=n*l*b;cc=(1-p)/p
 pi=[p,1-p];d=[-cc,F(1)];x=F(1,10000*n*n*m*m)
 r=[a+x*z for z in d];groups=[[n]*(l-1)+[n-1]+[0]*(m-l),[n]*l+[0]*(m-l)]
 fs=[[b+(F(k,p)-n)*x for k in row] for row in groups]
 Delta=[r[i]**2-sum(z*z for z in fs[i]) for i in range(2)]
 ee=(sum(pi[i]*r[i]**2/Delta[i] for i in range(2))-b)/sum(pi[i]/Delta[i] for i in range(2))
 X=[pi[i]*(r[i]**2-ee)/Delta[i] for i in range(2)]
 gt(ee,e0);eq(sum(X),b)
 uu=[1-a/z for z in r];U=sum(pi[i]*uu[i] for i in range(2));U2=sum(pi[i]*uu[i]**2 for i in range(2))
 score=F(0);rowprice=F(0)
 for i in range(2):
  R,u_i,c_i,la_i,eta_i=par(r[i])
  for k,f in zip(groups[i],fs[i]):
   Y=k*r[0]*uu[0]+(n-k)*r[1]*uu[1]+f*uu[i]
   price=n*a*a+c_i*f*f-K+2*b*Y
   eq(price,Y*Y)
   score+=X[i]*Y*Y;rowprice+=X[i]*price
 eq(score,rowprice)
 eq(rowprice,ee*sum(pi[i]*(a/r[i])**2 for i in range(2))-e0)
 for q in [0,1,100]:
  fullscore=score+q*U2
  limit=(q+ee)*(U2-U*U)+(q*U)**2/(q+a)
  gt(fullscore,limit)
  stats['fair_only_banks']+=1
# Independent TRUE dominated-fair uniform geometry banks, with arbitrary
# type partitions, via exact permutation-symmetrized centered Gram.
for n,m in [(3,2),(3,5),(4,2),(5,7),(10,4)]:
 a,b,K,e0,Rs,Rh,gg,gh,cap,par=setup(n,m);T=n*m+1
 for q in [0,1,3,100]:
  M=q*T+m;mu=q+a;efull=q+e0
  rows=[]
  for j in range(T):
   for _ in range(q):rows.append({j:F(1)})
  for i in range(m):rows.append({**{i*n+j:a for j in range(n)},T-1:b})
  # construct sparse actual table; one split column with m pieces
  eq(len(rows),M)
  mass=[F(0)]*T;energy=[F(0)]*T
  for row in rows:
   eq(sum(row.values()),1)
   for j,s in row.items():mass[j]+=s;energy[j]+=s*s
  for massj in mass:eq(massj,mu)
  eq(sum(energy)/T,efull)
  # Full uniformly random column permutation yields diagonal efull,
  # offdiag (mu-efull)/(T-1) via exact row-one identity.
  off=(mu-efull)/(T-1)
  center_diag=efull-mu/T;center_off=off-mu/T
  eq(center_diag+(T-1)*center_off,0)
  eigen=center_diag-center_off;ge(efull,eigen);ge(eigen,0)
  for _ in range(10):
   w=[F(rng.randrange(-10,11),7) for j in range(T)]
   mean=sum(w)/T;var=sum((z-mean)**2 for z in w)/T
   raw=(efull*sum(z*z for z in w)+off*(sum(w)**2-sum(z*z for z in w)))/T
   eq(raw,eigen*var+mu*mean*mean)
   ge(efull*var+mu*mean*mean,raw)
  stats['true_uniform_psd']+=1
# Exact nonuniform type bank with constant type masses per row:
# uniform within-type table, then mix a small 2x2 perturbation on low
# columns, symmetrized within that type. Full type energy equalized and
# type centered Gram exactly zero, so genuine PSD (low energy, as needed).
n=3;m=2;q=1;a,b,K,e0,Rs,Rh,gg,gh,cap,par=setup(n,m);T=14;M=18;mu=q+a;delta=F(1,10000)
r=[mu-delta,mu+delta];pi=[F(1,2),F(1,2)];low0=r[0]/M;high0=r[1]/M
base=[[low0]*7+[high0]*7 for _ in range(M)]
pert=[row[:] for row in base];step=low0/2
for j,k,sg in [(0,0,1),(0,1,-1),(1,0,-1),(1,1,1)]:pert[j][k]+=sg*step
target=r[1]**2/M;baseE=r[0]**2/M;deltaE=4*step*step/7
weight=(target-baseE)/deltaE;gt(weight,0);gt(1,weight)
for tab in [base,pert]:
 for row in tab:
  eq(sum(row),1)
  for x in row:ge(x,0)
  eq(sum(row[:7]),r[0]*7/M);eq(sum(row[7:]),r[1]*7/M)
 for j in range(T):eq(sum(row[j] for row in tab),r[j//7])
actual=[]
for ty in [0,1]:
 e=(1-weight)*sum(sum(row[j]**2 for row in base) for j in range(ty*7,(ty+1)*7))/7+weight*sum(sum(row[j]**2 for row in pert) for j in range(ty*7,(ty+1)*7))/7
 eq(e,target)
actual.append(e)
for i in range(2):
 for j in range(2):
  y=[7*r[0]/M,7*r[1]/M]
  B=F(M,T)*y[i]*y[j]
  center=pi[i]*r[i]*pi[j]*r[j]/mu
  eq(B,center)
for _ in range(20):
 u=F(rng.randrange(-10,11),7);v=F(rng.randrange(-10,11),7)
 var=(u-v)**2/4;mean=pi[0]*r[0]*u+pi[1]*r[1]*v
 Y=7*r[0]*u/M+7*r[1]*v/M
 raw=F(M,T)*Y*Y
 eq(raw,mean*mean/mu);ge(target*var+mean*mean/mu,raw)
stats['true_nonuniform_psd']+=1

print(json.dumps(dict(stats,checks=checks,certificates=certs),separators=(',',':')))
