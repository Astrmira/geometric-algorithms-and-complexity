from fractions import Fraction as F
from math import lcm
from random import Random
from collections import defaultdict
import json
checks=0
def chk(x):global checks;assert x;checks+=1
def eq(a,b):global checks;assert a==b,(a,b);checks+=1
def ge(a,b):global checks;assert a>=b,(a,b);checks+=1
def gt(a,b):global checks;assert a>b,(a,b);checks+=1
def E(a):
 q=a.numerator//a.denominator;b=a-q
 return q+(b**3*E(1/b) if b else 0)
stats=dict(compressed_banks=0,psd_q_checks=0,cross_scores=0,literal_tables=0,literal_columns=0,literal_rows=0,upper_tables=0,upper_full_rows=0,upper_high_rows=0,upper_bad_rows=0,upper_tail_rows=0,upper_bad_cols=0,upper_overcap=0)
samples=[]
def bank(n,K,L):
 a0=F(1,n);H=F(1,L);p=K*H;kappa=F(3*n,8*(n-1));M=round(F(L*L)/kappa);d=F(1,M)
 gt(F(1,n),p);z=a0-(n-1)*d;gt(z,0)
 rL=a0+d;rH=z+H;delta=p*H+(1-n*p)*d;a=a0+delta
 ge(rH,rL);eq((1-p)*rL+p*rH,a)
 g=d*d+2*a0*(n-1)*p*d/(1-p);el=a0*a0+g
 ehU=z*z+H*H;ehS=z*z+H*H/2
 gt(ehU,el);gt(el,ehS)
 lam=(el-ehS)/(ehU-ehS);gt(lam,0);gt(1,lam)
 # Physical row shapes with normalized exact multiplicities; entries are literal masses.
 # Return (normalized row count, low cells, high cells).
 # Row shapes are represented by counts, not allocated arrays.
 # Large tail row sizes verified algebraically rather than building M arrays.
 for frac,hiCount,hiSize in [(lam,L,H),(1-lam,2*L,H/2)]:
  eq(hiCount*hiSize,1)
  eq((n-1)*rL+z,1);eq(n*a0,1);eq(M*d,1)
  eq(p+(1-n*p)/n+(1-n*p)*d+p*H,a)
  eq(p*(n-1)*rL+(1-n*p)*(a0+d),(1-p)*rL)
  eq(p*z+p*H,p*rH)
  Ldiag=p*(n-1)*rL*rL+(1-n*p)*(a0*a0+d*d)
  Hdiag=p*z*z+p*H*hiSize
  eq(Ldiag,(1-p)*el)
  eq(Hdiag,p*(ehU if hiCount==L else ehS))
 eq(lam*ehU+(1-lam)*ehS,el)
 # True full row Gram, actual diagonal after the mixture.
 for q in [1,2,11,10000]:
  mu=q+a;ef=q+el
  Bhh=q*p+p*z*z+p*H;Blh=p*z*(1-z);Bll=mu-Bhh-2*Blh
  mH=p*(q+rH);mL=(1-p)*(q+rL)
  eq(Bhh+Blh,mH);eq(Bll+Blh,mL)
  Fhh=mH*mH/mu+ef*p*(1-p)-Bhh
  Fll=mL*mL/mu+ef*p*(1-p)-Bll
  Flh=mL*mH/mu-ef*p*(1-p)-Blh
  eq(Fhh,Fll);eq(Fhh,-Flh)
  CC=(q+rH)**2/mu-(q+el)
  eq(Fhh,p*(el-z*z-H)+p*p*CC)
  ge(CC,2*rH-a-el);gt(Fhh,0);ge(CC,a0*(1-a0)/2)
  for t in [d/2,d,H/2,H,1]:
   vl=min(d,t);vh=min(rH-a0,t)
   cross=vl*vl*Bll+2*vl*vh*Blh+vh*vh*Bhh-ef*((1-p)*vl*vl+p*vh*vh)
   eq(cross,vl*vl*(p*(n-1)**2*rL*rL+(1-n*p)/n+ (1-n*p)*d)-vl*vl*(1-p)*el+2*vl*vh*Blh+vh*vh*(p*z*z+p*H-p*el))
   ge(cross,0);ge((mL*vl+mH*vh)**2/mu-ef*((1-p)*vl+p*vh)**2,cross)
   ge((q+a0+t)**2*delta*delta/mu,cross);stats['cross_scores']+=1
  stats['psd_q_checks']+=1
 b=1-(n-1)*a;c=a-b
 eq(E(a),(n-1)*a**3+b**3+b**3*E(c/b))
 ge((n-1)*a**3+b**3+b*c*c,E(a));ge(E(a),a0*a0)
 gap=el-E(a);gt(gap,0)
 gt(gap/H**3,0);ge(delta,(K+F(1,10))*H*H)
 stats['compressed_banks']+=1
 if L==96 or n in [2,5,12] and L%(8*K*n)==0:
  samples.append(dict(n=n,K=K,L=L,M=M,delta=str(delta),gap_over_H3=str(gap/H**3),g_over_H3=str(g/H**3),lambda_=str(lam)))
 return dict(n=n,K=K,L=L,M=M,d=d,a0=a0,H=H,p=p,z=z,rL=rL,rH=rH,delta=delta,el=el,lam=lam)
# Avoid physical allocation of huge M-length rows in compressed control.
# Replace unused variants initialization in generation below (all masses validated exactly).
for n in range(2,13):
 K=4*n*n
 for L in [8*K*n,16*K*n,32*K*n]:
  bank(n,K,L)
b=bank(2,16,96)
n=b['n'];K=b['K'];L=b['L'];M=b['M'];H=b['H'];p=b['p'];d=b['d'];a0=b['a0'];z=b['z'];rL=b['rL'];rH=b['rH'];el=b['el'];lam=b['lam'];a=a0+b['delta']
# Literal actual U and S, not only compressed row shape arithmetic.
T=lcm((p/F(2*L)).denominator,((1-n*p)/n).denominator,((1-n*p)/M).denominator)
hc=int(p*T);lc=T-hc;eq(F(hc,T),p);q=1
gr=[]
for split in [1,2]:
 rows=[[(j,F(1))] for j in range(T) for _ in range(q)]
 for i in range(hc):
  rows.append([(i,z)]+[(hc+(n-1)*i+j,rL) for j in range(n-1)])
 start=n*hc
 for i in range(start,T,n):rows.append([(j,a0) for j in range(i,i+n)])
 for i in range(start,T,M):rows.append([(j,d) for j in range(i,i+M)])
 for rep in range(split):
  for i in range(0,hc,split*L):rows.append([(j,H/split) for j in range(i,i+split*L)])
 mass=[F(0)]*T;en=[F(0)]*T;Bhh=Blh=Bll=F(0)
 for row in rows:
  eq(len(set(j for j,s in row)),len(row));eq(sum(s for j,s in row),1)
  high=sum(s for j,s in row if j<hc);Bhh+=high*high;Blh+=high*(1-high);Bll+=(1-high)**2
  for j,s in row:gt(s,0);mass[j]+=s;en[j]+=s*s
 for i in range(T):
  eq(mass[i],q+(rH if i<hc else rL))
 eh=sum(en[:hc])/hc;ee=sum(en[hc:])/lc
 eq(ee,q+el);eq(eh,q+z*z+H*H/split)
 eq(F(len(rows),T),q+a);eq(Bhh/T,q*p+p*z*z+p*H)
 stats['literal_rows']+=len(rows);stats['literal_columns']+=T;stats['literal_tables']+=1
 gr.append((eh,ee,Bhh/T,Blh/T,Bll/T))
eq(lam*gr[0][0]+(1-lam)*gr[1][0],q+el)
for j in [2,3,4]:eq(gr[0][j],gr[1][j])
# Independent actual-array upper charging and row product inequalities, not presumed fair.
rng=Random(740)
for n in [2,3,5]:
 a0=F(1,n);c0=a0/2
 for q in [1,2]:
  B=18*n*(q+1)/a0;M0=(B+4)/c0;t=a0/(100*n*M0);tau=M0*t
  gt(1-tau+a0-tau,1);gt((n+1)*(a0-tau),1);gt(1-a0/2,(n-1)*(a0+t+tau))
  for trial in range(6):
   TT=n*100;rows=[{i:F(1)} for i in range(TT) for _ in range(q)]
   rows.extend({j:a0 for j in range(i,i+n)} for i in range(0,TT,n))
   for k in range(2):
    row=defaultdict(F);left=F(1)
    for j in range(10):
     s=min(left,F(1,2**(j+1)));row[rng.randrange(TT)]+=s;left-=s
    if left:row[rng.randrange(TT)]+=left
    rows.append(dict(row))
   # Actual z>r good column, by pure-row/primary-row exchange.
   a,b=0,1;i=q*a;k=q*TT+a//n;eps=tau/4
   rows[i][a]-=eps;rows[i][b]=eps;rows[k][b]-=eps;rows[k][a]+=eps
   # Severe defects in some untouched low columns via mixing distinct pure rows.
   for j in range(8):
    c,d1=rng.sample(range(2,TT),2);i=q*c;k=q*d1
    eps=min(rows[i].get(c,0),rows[k].get(d1,0),F(1,4))
    if eps:
     rows[i][c]-=eps;rows[i][d1]=rows[i].get(d1,0)+eps
     rows[k][d1]-=eps;rows[k][c]=rows[k].get(c,0)+eps
   cols=[[] for _ in range(TT)]
   for k,row in enumerate(rows):
    row={i:s for i,s in row.items() if s};rows[k]=row;eq(sum(row.values()),1)
    for i,s in row.items():cols[i].append((s,k))
   ds=[];good={};bad=set();high=set();ens=[]
   for i,col in enumerate(cols):
    col=sorted(col,reverse=True);r=sum(s for s,k in col)-q;di=r-a0;ge(di,0);ds.append(di);ec=sum(s*s for s,k in col);ens.append(ec)
    if di>t:high.add(i);continue
    U=sum(1-s for s,k in col[:q]);z,k=col[q] if len(col)>q else (F(0),-1);W=sum(s for s,k in col[q+1:])
    eq(z,r+U-W);ge(q+r*r-ec,(1-r)*U+r*W)
    if U>tau or W>tau:
     gt(U+W,tau);ge(3*t-c0*tau,ec-q-a0*a0);bad.add(i);continue
    zp=min(z,r);ge(zp*zp-a0*a0+tau*W,ec-q-a0*a0);ge(z,a0-tau);ge(zp,a0-tau)
    good[i]=(k,z,zp,W,[kk for s,kk in col[:q]])
    if z>r:stats['upper_overcap']+=1
   rr=defaultdict(list);unit=set(kk for _,_,_,_,ks in good.values() for kk in ks)
   for i,(k,z,zp,W,ks) in good.items():rr[k].append(i)
   v=[min(di,t) for di in ds];cross=F(0)
   for row in rows:
    y=sum(v[i]*s for i,s in row.items());cross+=y*y-sum(v[i]**2*s*s for i,s in row.items())
   shortH=shortB=shortW=full=F(0);brows=0;trows=0
   for k,ids in rr.items():
    chk(k not in unit);chk(len(ids)<=n)
    zsum=sum(good[i][1] for i in ids);P=sum(good[i][2]**2-a0*a0 for i in ids);S=sum(max(F(0),good[i][2]-a0) for i in ids)
    if len(ids)==n:
     ge(1,zsum);ge((n+1)*t*S,P);full+=P;stats['upper_full_rows']+=1;continue
    ge(1-a0/2,zsum);ge(3*sum(ds[i] for i in ids),P)
    row=rows[k]
    hmass=sum(s for i,s in row.items() if i in high);bmass=sum(s for i,s in row.items() if i in bad);wmass=1-zsum-hmass-bmass
    ge(max(hmass,bmass,wmass),a0/6)
    if hmass>=a0/6:
     yy=sum(v[i]*s for i,s in row.items());cc=yy*yy-sum(v[i]**2*s*s for i,s in row.items())
     ge(cc,a0*a0/12*t*sum(ds[i] for i in ids));shortH+=P;stats['upper_high_rows']+=1
    elif bmass>=a0/6:shortB+=P;brows+=1;stats['upper_bad_rows']+=1
    else:shortW+=P;trows+=1;stats['upper_tail_rows']+=1
   ge(6*(q+1)/a0*len(bad),brows);ge(6/a0*sum(g[3] for g in good.values()),trows)
   ge(B*t*len(bad),shortB);ge(0,shortB+sum(ens[i]-q-a0*a0 for i in bad))
   ge(36/(a0*a0*t)*cross,shortH)
   total=sum(ens[i]-q-a0*a0 for i in range(TT) if i not in high)
   rhs=(n+1)*t*sum(ds[i] for i in good)+tau*sum(g[3] for g in good.values())+18*n*t/a0*sum(g[3] for g in good.values())+36/(a0*a0*t)*cross
   ge(rhs,total);stats['upper_tables']+=1;stats['upper_bad_cols']+=len(bad)
print(json.dumps(dict(stats=stats,literal_T=T,samples=samples,checks=checks),separators=(',',':')))
