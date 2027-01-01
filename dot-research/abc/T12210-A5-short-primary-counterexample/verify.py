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
 cHS=f*p;cHO=(1-f)*p;cSO=s-cHS;cOO=(1-n*s-n*(1-f)*p)/n-(n-1)*delta;cShort=n*delta
 if min(cHS,cHO,cSO,cOO)<=0:return None
 Kgrp=k//n;eq(Kgrp,F(k,n));eq(f*Kgrp,int(f*Kgrp));T=extra*lcm((p/(2*Kgrp)).denominator,cHS.denominator,cHO.denominator,cSO.denominator,cOO.denominator,cShort.denominator,s.denominator)
 N=int(cShort*T);eq(F(N,T),cShort);eq(cHS+cHO+cSO+cOO+cShort,a0+delta);eq((n-2)*cHS+(n-1)*(cHO+cSO)+n*cOO+(n-1)*cShort,o)
 rs=[a0+h/k,a0+dS,a0+dO];pi=[p,s,o];eq(sum(pi[i]*rs[i] for i in range(3)),a0+delta)
 zS=a0-dS-(n-2)*dO;zO=a0-(n-1)*dO
 return dict(n=n,s=s,lam=lam,h=h,P=P,k=k,p=p,o=o,delta=delta,a0=a0,c=c,C0=C0,f=f,A=A,g0=g0,x0=x0,dO=dO,dS=dS,cHS=cHS,cHO=cHO,cSO=cSO,cOO=cOO,cShort=cShort,T=T,N=N,rs=rs,pi=pi,zS=zS,zO=zO,Kgrp=Kgrp)
def variant(b,x,split,q=1):
 n=b['n'];s=b['s'];lam=b['lam'];h=b['h'];P=b['P'];k=b['k'];p=b['p'];o=b['o'];delta=b['delta'];a0=b['a0'];dO=b['dO'];dS=b['dS'];cHS=b['cHS'];cHO=b['cHO'];cSO=b['cSO'];cOO=b['cOO'];cs=b['cShort'];N=b['N'];rs=b['rs'];pi=b['pi'];zS=b['zS'];zO=b['zO'];f=b['f']
 prim=[(cHS,[zS,a0+dS,(n-2)*(a0+dO)]),(cHO,[zO,F(0),(n-1)*(a0+dO)]),(cSO,[F(0),a0-(n-1)*x,(n-1)*(a0+x)]),(cOO,[F(0),F(0),F(1)])]
 YH=(h+k*(f*(dS+(n-2)*dO)+(1-f)*(n-1)*dO))/n
 YS=cSO*(dS+(n-1)*x)/cs;YO=(n-1)*a0+(n-1)*dO+((n-1)*cSO*(dO-x)+n*cOO*dO)/cs
 if not (0<YH<a0-(n-1)*dO and 0<=YS<=1 and 0<=YO<=1):return None
 eq(YH+YS+YO,1)
 tails=[YH,YS,YO];B=[[q*pi[i] if i==j else F(0) for j in range(3)] for i in range(3)]
 for count,row in prim+[(cs,tails)]:
  eq(sum(row),1);ge(min(row),0)
  for i in range(3):
   for j in range(3):B[i][j]+=count*row[i]*row[j]
 for i in range(3):eq(sum(B[i]),pi[i]*(q+rs[i]))
 EH=f*(zS*zS+(h/k+dS+(n-2)*dO)**2/split)+(1-f)*(zO*zO+(h/k+(n-1)*dO)**2/split)
 ES=(cHS*(a0+dS)**2+cSO*((a0-(n-1)*x)**2+(dS+(n-1)*x)**2/N))/s
 EO=(((n-2)*cHS+(n-1)*cHO)*(a0+dO)**2+(n-1)*cSO*((a0+x)**2+(dO-x)**2/N)+n*cOO*(a0*a0+dO*dO/N)+(n-1)*cs*(a0*a0+dO*dO))/o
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

stats=dict(banks=0,psd=0,full_score_tests=0,finite_above_clean=0,literal_tables=0,literal_rows=0,literal_cols=0,literal_short_rows=0,cyclic_short_tail_cells=0,jensen_factor=0)
samples=[]
params=[(2,F(1,4),F(3,8),F(19,25),F(8,5)),(2,F(1,4),F(3,8),F(19,25),F(25,16))]
for n in range(2,17):
 s=F(1,2*n);lam=F(3,2)*s;h=F(3,4)+F(1,1000*n)
 C0=F(n-1,n*n);c=2*F(n-1,n)
 lo=c*F(3,2)*(1-h);hi=n*C0*F(3,4);P=h*h/((lo+hi)/2)
 params.append((n,s,lam,h,P))
for n,s,lam,h,P in params:
 a0=F(1,n);C0=a0*(1-a0);c=2*(1-a0);rr=h*h/P
 gt(rr,c*(lam/s)*(1-h));gt(2*c*(lam/s)*(1-h),rr);gt(1-rr/(n*C0),(lam/s-1)**2)
 f=(n-1)*lam
 k=100000*n*f.denominator
 b=setup(n,s,lam,h,P,k);assert b
 for q in [1,2,10000]:
  R=feasible(b,q);assert R
  gap=R['e']-E(a0+b['delta']);gt(gap,0)
  old_upper=F(44449,100000)**2 if n==2 else C0
  gt(gap*gap,old_upper*b['delta']**3);stats['finite_above_clean']+=1
  # True full score comparator, includes arbitrary O score.
  pi=b['pi'];rs=b['rs'];mass=[pi[i]*(q+rs[i]) for i in range(3)];mu=q+a0+b['delta'];ef=q+R['e']
  for v in [[1,0,0],[0,1,0],[0,0,1],[1,2,-3],[-1,8,9],[11,13,-7]]:
   Y2=sum(v[i]*v[j]*R['B'][i][j] for i in range(3) for j in range(3))
   rhs=ef*(sum(pi[i]*v[i]**2 for i in range(3))-sum(pi[i]*v[i] for i in range(3))**2)+sum(mass[i]*v[i] for i in range(3))**2/mu
   ge(rhs,Y2);stats['full_score_tests']+=1
  for vv in R['V']:
   for v in vv['vv']:
    yh=v['tails'][0]
    eq(b['delta']*(n*yh)**2,n*b['cShort']*yh*yh);stats['jensen_factor']+=1
  stats['psd']+=1
 stats['banks']+=1
 samples.append(dict(n=n,P=str(P),h=str(h),k=k,T=b['T'],N=b['N'],limit_coeff_sq=str((c*lam/s)**2*P*(1-h)**2),clean_upper_sq=str(old_upper)))
# Literal actual short rows n=2 and n=3, including cyclic distinct-cell correction.
for n,s,lam,h,P,k in [(2,F(1,4),F(3,8),F(4,5),F(2),32),(3,F(1,6),F(1,4),F(4,5),F(3,2),48)]:
 b=setup(n,s,lam,h,P,k);r=feasible(b);assert r
 T=b['T'];N=b['N'];K=b['Kgrp'];p,s,o=b['pi'];rs=b['rs'];a0=b['a0'];dS=b['dS'];dO=b['dO'];f=b['f'];zS=b['zS'];zO=b['zO']
 hc=int(p*T);sc=int(s*T);oc=T-hc-sc;hs=int(b['cHS']*T);ho=hc-hs;so=sc-hs
 HI=list(range(hc));SI=list(range(hc,hc+sc));OI=list(range(hc+sc,T))
 def literal(v,q=1):
  x=v['x'];split=v['split'];prim=[];used=[None]*T;off=0
  for j in range(hs):
   prim.append([(HI[j],zS),(SI[j],a0+dS)]+[(jj,a0+dO) for jj in OI[off:off+n-2]]);off+=n-2
  for j in range(ho):
   prim.append([(HI[hs+j],zO)]+[(jj,a0+dO) for jj in OI[off:off+n-1]]);off+=n-1
  for j in range(so):
   prim.append([(SI[hs+j],a0-(n-1)*x)]+[(jj,a0+x) for jj in OI[off:off+n-1]]);off+=n-1
  short=[]
  for _ in range(N):short.append([(jj,a0) for jj in OI[off:off+n-1]]);off+=n-1
  for j in range(off,oc,n):prim.append([(jj,a0) for jj in OI[j:j+n]])
  eq(F(len(prim),T),a0-(n-1)*b['delta']);eq(F(len(short),T),n*b['delta'])
  for row in prim+short:
   for j,z in row:assert used[j] is None;used[j]=z
  eq(sum(x for x in used),a0*T)
  HH=[];L1=int(f*split*K);L2=split*K-L1
  eq(hs//L1,ho//L2);eq(hs%L1,0);eq(ho%L2,0)
  for _ in range(split):
   for j in range(hs//L1):
    row=[(i,(h/k+dS+(n-2)*dO)/split) for i in HI[j*L1:(j+1)*L1]]
    row.extend((i,(h/k+(n-1)*dO)/split) for i in HI[hs+j*L2:hs+(j+1)*L2])
    eq(len(row),split*K);HH.append(row)
  eq(len(HH),N)
  # Preserve primary role cells; cyclically fill short ordinary leftovers in adjacent row.
  short_ids=set(j for row in short for j,_ in row)
  lows=[]
  def typ(j):return 0 if j<hc else 1 if j<hc+sc else 2
  for j in SI+OI:
   W=rs[typ(j)]-used[j];ge(W,0)
   if j in short_ids:eq(W,dO)
   elif W:lows.append((j,W/N))
  shortrows=[]
  for j in range(N):
   prev=short[(j-1)%N];cyc=[(i,dO) for i,_ in prev]
   gt(N,1);eq(set(i for i,_ in short[j])&set(i for i,_ in cyc),set())
   row=short[j]+HH[j]+cyc+lows
   eq(sum(z for i,z in row),1);eq(len(set(i for i,z in row)),len(row))
   eq(sum(z for i,z in HH[j]),v['tails'][0]);shortrows.append(row)
   stats['cyclic_short_tail_cells']+=len(cyc)
  rows=[[(j,F(1))] for j in range(T) for _ in range(q)]+prim+shortrows
  B=[[F(0)]*3 for _ in range(3)];mass=[F(0)]*T;en=[F(0)]*T
  for row in rows:
   eq(len(set(j for j,z in row)),len(row));eq(sum(z for j,z in row),1)
   Y=[F(0)]*3
   for j,z in row:gt(z,0);mass[j]+=z;en[j]+=z*z;Y[typ(j)]+=z
   for i in range(3):
    for j in range(3):B[i][j]+=Y[i]*Y[j]/T
  for j in range(T):eq(mass[j],q+rs[typ(j)])
  er=[sum(en[:hc])/hc-q,sum(en[hc:hc+sc])/sc-q,sum(en[hc+sc:])/oc-q]
  eq(er,v['e']);eq(B,v['B']);eq(F(len(rows),T),q+a0+b['delta'])
  stats['literal_rows']+=len(rows);stats['literal_tables']+=1;stats['literal_cols']+=T;stats['literal_short_rows']+=N
  return er,B
 for V in r['V']:
  vv=[literal(v) for v in V['vv']];w=V['w'];eq([w*vv[0][0][i]+(1-w)*vv[1][0][i] for i in range(3)],V['e']);eq(mix(vv[0][1],vv[1][1],w),V['B'])
 gt(r['det'],0)
eq((F(3,2))**2*F(8,5)*(F(6,25))**2,F(648,3125));gt(F(648,3125),F(44449,100000)**2)
eq((F(3,2))**2*F(25,16)*(F(6,25))**2,F(9,20)**2)
for n in range(3,100):gt(F(27*n,64),1)
print(json.dumps(dict(stats=stats,samples=samples,checks=checks),separators=(',',':')))
