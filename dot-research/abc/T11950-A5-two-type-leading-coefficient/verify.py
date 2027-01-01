from fractions import Fraction as F
from math import lcm
import json
checks=0
def chk(x):global checks;assert x;checks+=1
def eq(a,b):global checks;assert a==b,(a,b);checks+=1
def ge(a,b):global checks;assert a>=b,(a,b);checks+=1
def gt(a,b):global checks;assert a>b,(a,b);checks+=1
stats=dict(banks=0,psd=0,literal_tables=0,literal_rows=0,literal_cols=0,coefficient_bounds=0)
samples=[]
def bank(n,m,k):
 a0=F(1,n);c=2*a0*(n-1);C0=a0*(1-a0);D=F(m-1,2*n*m);beta=1-D
 ell0=(c*D+min(2*c*D,C0))/(2*beta**2)
 gt(ell0*beta**2,c*D);gt(min(2*c*D,C0),ell0*beta**2)
 ell=round(ell0*k*k);p=F(k,ell+n*k);H=beta/k;d=(1-beta)/ell;z=a0-(n-1)*d;delta=p/k
 gt(F(1,n),p);gt(z,0);eq((1-n*p)/ell,delta);eq(p*H+(1-n*p)*d,delta)
 a=a0+delta;rL=a0+d;rH=z+H
 eq((1-p)*rL+p*rH,a);eq(k*H+ell*d,1)
 eL=a0*a0+d*d+c*p*d/(1-p);eU=z*z+H*H;eS=z*z+H*H/2
 if not eS<eL<eU:return None
 lam=(eL-eS)/(eU-eS);gt(lam,0);gt(1,lam);eq(lam*eU+(1-lam)*eS,eL)
 eq(p*(n-1)*rL*rL+(1-n*p)*(a0*a0+d*d),(1-p)*eL)
 eq(n*a0,1);eq((n-1)*rL+z,1)
 for q in [1,2,10000]:
  mu=q+a;Bhh=q*p+p*z*z+delta*beta*beta
  Blh=p*z*(1-z)+delta*beta*(1-beta);Bll=mu-Bhh-2*Blh
  mH=p*(q+rH);mL=(1-p)*(q+rL)
  eq(Bhh+Blh,mH);eq(Bll+Blh,mL)
  Fhh=mH*mH/mu+(q+eL)*p*(1-p)-Bhh
  Fll=mL*mL/mu+(q+eL)*p*(1-p)-Bll
  Flh=mL*mH/mu-(q+eL)*p*(1-p)-Blh
  eq(Fhh,Fll);eq(Fhh,-Flh)
  gt(Fhh,0);CC=2*rH-a-eL+(rH-a)**2/mu;eq(Fhh,p*(eL-z*z)+p*p*CC-delta*beta*beta)
  stats['psd']+=1
 coeff2=c*c*D*D/ell0;opt2=(1-F(1,2*n))**2*F(n-1,n*n)
 ge(opt2,coeff2);stats['coefficient_bounds']+=1
 stats['banks']+=1
 if m==100:samples.append(dict(n=n,k=k,ell=ell,delta=str(delta),limit_lower_sq=str(coeff2),opt_sq=str(opt2)))
 return dict(n=n,k=k,ell=ell,p=p,H=H,d=d,z=z,delta=delta,a=a,a0=a0,beta=beta,rH=rH,rL=rL,eL=eL,lam=lam)
for n in range(2,14):
 for m in [5,20,100]:
  k=1000*n*m
  assert bank(n,m,k)
# Literal small enough, strict parameter and true full margins.
b=None
for k in [24,32,48,64,96]:
 b=bank(2,5,k)
 if b:break
assert b
n=b['n'];k=b['k'];ell=b['ell'];p=b['p'];H=b['H'];d=b['d'];z=b['z'];a=b['a'];a0=b['a0'];beta=b['beta'];rL=b['rL'];rH=b['rH'];eL=b['eL'];lam=b['lam'];delta=b['delta']
T=lcm((p/(2*k)).denominator,((1-n*p)/n).denominator,((1-n*p)/ell).denominator)
hc=int(p*T);start=n*hc;gr=[]
for split in [1,2]:
 rows=[[(j,F(1))] for j in range(T)]
 for i in range(hc):rows.append([(i,z)]+[(hc+i*(n-1)+j,rL) for j in range(n-1)])
 for i in range(start,T,n):rows.append([(j,a0) for j in range(i,i+n)])
 lowgroups=[[(j,d) for j in range(i,i+ell)] for i in range(start,T,ell)]
 highgroups=[]
 for _ in range(split):
  for i in range(0,hc,split*k):highgroups.append([(j,H/split) for j in range(i,i+split*k)])
 eq(len(highgroups),len(lowgroups))
 for ls,hs in zip(lowgroups,highgroups):rows.append(ls+hs);eq(sum(s for _,s in hs),beta)
 mass=[F(0)]*T;en=[F(0)]*T;Bhh=Blh=Bll=F(0)
 for row in rows:
  eq(len(set(j for j,s in row)),len(row));eq(sum(s for j,s in row),1)
  yh=sum(s for j,s in row if j<hc);Bhh+=yh*yh;Blh+=yh*(1-yh);Bll+=(1-yh)**2
  for j,s in row:gt(s,0);mass[j]+=s;en[j]+=s*s
 for j in range(T):eq(mass[j],1+(rH if j<hc else rL))
 eq(sum(en[hc:])/(T-hc),1+eL);eh=sum(en[:hc])/hc;eq(eh,1+z*z+H*H/split)
 eq(F(len(rows),T),1+a);eq(Bhh/T,p+p*z*z+delta*beta*beta)
 gr.append((eh,Bhh/T,Blh/T,Bll/T));stats['literal_tables']+=1;stats['literal_cols']+=T;stats['literal_rows']+=len(rows)
eq(lam*gr[0][0]+(1-lam)*gr[1][0],1+eL)
for j in [1,2,3]:eq(gr[0][j],gr[1][j])
# Exact scalar maximization certificate: squared target c D (1-D)^2.
# derivative c(1-D)(1-3D)≥0 throughout permitted D≤1/(2n).
for n in range(2,100):
 c=F(2*(n-1),n);Dmax=F(1,2*n)
 eq(c*Dmax*(1-Dmax)**2,(1-Dmax)**2*F(n-1,n*n))
 for j in range(101):
  D=Dmax*j/100;ge(c*(1-D)*(1-3*D),0);ge(c*Dmax*(1-Dmax)**2,c*D*(1-D)**2)
print(json.dumps(dict(stats=stats,literal_T=T,literal_k=k,literal_ell=ell,samples=samples,checks=checks),separators=(',',':')))
