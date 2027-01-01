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
def mix(X,Y,w):return [[w*X[i][j]+(1-w)*Y[i][j] for j in range(3)]for i in range(3)]
def setup(s,lam,h,P,k,extra=1):
 p=P/k;o=1-s-p;delta=p/k;a0=F(1,2);A=P*(1-h)/s;g0=lam*P*A;x0=(1-s)*g0/s
 dO=2*x0/k**3;dS=(delta-p*h/k-o*dO)/s
 if dS<=0 or p<=0 or o<=0:return None
 cHS=lam*p;cHO=(1-lam)*p;cSO=s-cHS;cOO=(1-2*s-2*(1-lam)*p)/2
 if min(cHS,cHO,cSO,cOO)<=0:return None
 T=extra*lcm((p/(2*k)).denominator,cHS.denominator,cHO.denominator,cSO.denominator,cOO.denominator,s.denominator)
 N=int(delta*T);eq(F(N,T),delta)
 q0=1;rs=[a0+h/k,a0+dS,a0+dO];pi=[p,s,o]
 eq(sum(pi[i]*rs[i] for i in range(3)),a0+delta)
 return dict(s=s,lam=lam,h=h,P=P,k=k,p=p,o=o,delta=delta,a0=a0,A=A,g0=g0,x0=x0,dO=dO,dS=dS,cHS=cHS,cHO=cHO,cSO=cSO,cOO=cOO,T=T,N=N,rs=rs,pi=pi)
def variant(b,x,split,q=1):
 s=b['s'];lam=b['lam'];h=b['h'];P=b['P'];k=b['k'];p=b['p'];o=b['o'];delta=b['delta'];a0=b['a0'];dO=b['dO'];dS=b['dS'];cHS=b['cHS'];cHO=b['cHO'];cSO=b['cSO'];cOO=b['cOO'];N=b['N'];rs=b['rs'];pi=b['pi']
 prim=[(cHS,[a0-dS,a0+dS,F(0)]),(cHO,[a0-dO,F(0),a0+dO]),(cSO,[F(0),a0-x,a0+x]),(cOO,[F(0),F(0),F(1)])]
 YH=h+k*(lam*dS+(1-lam)*dO);YS=cSO*(dS+x)/delta;YO=(cSO*(dO-x)+2*cOO*dO)/delta
 if not (0<YH<1 and 0<=YS<=1 and 0<=YO<=1):return None
 eq(YH+YS+YO,1)
 tails=[YH,YS,YO];B=[[q*pi[i] if i==j else F(0) for j in range(3)]for i in range(3)]
 for count,row in prim+[(delta,tails)]:
  eq(sum(row),1)
  for i in range(3):
   for j in range(3):B[i][j]+=count*row[i]*row[j]
 for i in range(3):eq(sum(B[i]),pi[i]*(q+rs[i]))
 EH=lam*((a0-dS)**2+(h/k+dS)**2/split)+(1-lam)*((a0-dO)**2+(h/k+dO)**2/split)
 ES=(cHS*(a0+dS)**2+cSO*((a0-x)**2+(dS+x)**2/N))/s
 EO=(cHO*(a0+dO)**2+cSO*((a0+x)**2+(dO-x)**2/N)+2*cOO*(a0*a0+dO*dO/N))/o
 return dict(e=[EH,ES,EO],B=B,x=x,split=split,tails=tails,prim=prim)
def feasible(b,full=False,q=1):
 x0=b['x0'];k=b['k'];q=q;V=[]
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

stats=dict(banks=0,psd=0,literal_tables=0,literal_rows=0,literal_cols=0,finite_above_2type=0)
samples=[]
s=F(1,4);lam=F(5,16)
params=[(s,lam,F(33,40),F(3))]
for t in [F(1,8),F(1,4),F(1,3),F(1,2)]:
 for m in [100,1000]:
  s=F(1,4);lam=s*(1+t);h0=(3+t)/4;h=h0+F(1,m)
  lo=(1+t)*(1-h);hi=F(1,4)*(1-t*t);r=(lo+hi)/2
  gt(r,lo);gt(2*lo,r);gt(hi,r);P=h*h/r
  params.append((s,lam,h,P))
for s,lam,h,P in params:
 t=lam/s-1;rr=h*h/P;gt(rr,(lam/s)*(1-h));gt(2*(lam/s)*(1-h),rr);gt(1-4*rr,t*t)
 coeff2=(lam/s)**2*P*(1-h)**2
 for k in [10000*lam.denominator,100000*lam.denominator]:
  b=setup(s,lam,h,P,k)
  assert b
  for q in [1,2,10000]:
   r=feasible(b,q=q);assert r
   gap=r['e']-E(F(1,2)+b['delta']);gt(gap,0)
   if gap*gap>F(9,64)*b['delta']**3:stats['finite_above_2type']+=1
   stats['psd']+=1
  stats['banks']+=1
  if k==100000*lam.denominator:
   samples.append(dict(t=str(t),h=str(h),P=str(P),k=k,T=b['T'],tail_rows=b['N'],limit_coeff_sq=str(coeff2),finite_coeff_sq=str(gap*gap/b['delta']**3)))
# Literal actual four tables at k=48: every cell and margin separately replayed.
b=setup(F(1,4),F(5,16),F(33,40),F(3),48)
r=feasible(b);assert r
T=b['T'];N=b['N'];k=b['k'];pi=b['pi'];p,s,o=pi;rs=b['rs'];dS=b['dS'];dO=b['dO'];lam=b['lam'];a0=b['a0'];h=b['h']
hc=int(p*T);sc=int(s*T);oc=T-hc-sc;hs=int(b['cHS']*T);ho=hc-hs;so=sc-hs
HI=list(range(hc));SI=list(range(hc,hc+sc));OI=list(range(hc+sc,T))
def literal(v,q=1):
 x=v['x'];split=v['split'];prim=[];used=[None]*T
 for j in range(hs):prim.append([(HI[j],a0-dS),(SI[j],a0+dS)])
 for j in range(ho):prim.append([(HI[hs+j],a0-dO),(OI[j],a0+dO)])
 for j in range(so):prim.append([(SI[hs+j],a0-x),(OI[ho+j],a0+x)])
 for j in range(ho+so,oc,2):prim.append([(OI[j],a0),(OI[j+1],a0)])
 eq(len(prim),T//2)
 for row in prim:
  for j,z in row:assert used[j] is None;used[j]=z
 eq(sum(x for x in used),F(T,2))
 HH=[]
 L1=int(lam*split*k);L2=split*k-L1
 eq(hs//L1,ho//L2);eq(hs%L1,0);eq(ho%L2,0)
 for _ in range(split):
  for j in range(hs//L1):
   row=[(i,(h/k+dS)/split) for i in HI[j*L1:(j+1)*L1]]
   row.extend((i,(h/k+dO)/split) for i in HI[hs+j*L2:hs+(j+1)*L2])
   eq(len(row),split*k);HH.append(row)
 eq(len(HH),N)
 low=[]
 def typ(j):return 0 if j<hc else 1 if j<hc+sc else 2
 for j in SI+OI:
  W=rs[typ(j)]-used[j];ge(W,0)
  if W:low.append((j,W/N))
 rows=[[(j,F(1))] for j in range(T) for _ in range(q)]+prim+[row+low for row in HH]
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
 stats['literal_rows']+=len(rows);stats['literal_tables']+=1;stats['literal_cols']+=T
 return er,B
for V in r['V']:
 vv=[literal(v) for v in V['vv']];w=V['w']
 eq([w*vv[0][0][i]+(1-w)*vv[1][0][i] for i in range(3)],V['e'])
 eq(mix(vv[0][1],vv[1][1],w),V['B'])
gt(r['det'],0)
# Exact specific strict comparison and scalar slack maximization.
eq((F(5,4))**2*3*(1-F(33,40))**2,F(147,1024))
gt(F(147,1024),F(9,64))
eq((3+F(1,4))**2*(1-F(1,4)**2)/64,F(2535,16384))
gt(F(2535,16384),F(9,64))
print(json.dumps(dict(stats=stats,literal_T=T,literal_N=N,literal_det=str(r['det']),samples=samples,checks=checks),separators=(',',':')))
