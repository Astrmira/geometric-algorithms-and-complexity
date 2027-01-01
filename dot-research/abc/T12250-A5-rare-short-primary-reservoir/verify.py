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

def setup(n,s,lam,theta,D,P,k,extra=1):
 B=1-D;a0=F(1,n);c=2*a0*(n-1);C0=a0*(1-a0);f=(n-1)*lam;p=P/k;o=1-s-p;delta=p/k
 A=P*D/s;G0=c*lam*P*A;x0=(1-s)*G0/(c*s);dO=2*x0/k**3;dS=(D*delta-o*dO)/s
 if dS<=0 or o<=0:return None
 cRS=n*theta*delta;cLS=n*(1-theta)*delta;pL=p-cRS;cHS=f*pL;cHO=(1-f)*pL;cSO=s-cHS
 cOO=(o-(n-2)*cHS-(n-1)*(cHO+cSO)-(n-2)*cRS-(n-1)*cLS)/n
 if min(cHS,cHO,cSO,cOO,pL,cRS,cLS)<=0:return None
 K=(k-n*theta)/(n*(1-theta))
 if K.denominator!=1:return None
 K=int(K)
 T=extra*lcm((pL/(2*K)).denominator,cHS.denominator,cHO.denominator,cSO.denominator,cOO.denominator,cRS.denominator,cLS.denominator,s.denominator)
 NR=int(cRS*T);NL=int(cLS*T);gt(NR+NL,1);eq(NL%2,0);eq(F(NL,T),cLS);eq(F(NR,T),cRS);eq(pL*T,K*NL)
 eq(cHS+cHO+cSO+cOO+cRS+cLS,a0+delta);eq(cHS+cHO+cSO+cOO,a0-(n-1)*delta)
 eq((n-2)*(cHS+cRS)+(n-1)*(cHO+cSO+cLS)+n*cOO,o)
 rs=[a0+B/k,a0+dS,a0+dO];pi=[p,s,o];eq(sum(pi[i]*rs[i] for i in range(3)),a0+delta)
 zS=a0-dS-(n-2)*dO;zO=a0-(n-1)*dO;zR=a0+B/k
 return dict(n=n,s=s,lam=lam,theta=theta,D=D,B=B,P=P,k=k,p=p,o=o,delta=delta,a0=a0,c=c,C0=C0,f=f,A=A,G0=G0,x0=x0,dO=dO,dS=dS,cHS=cHS,cHO=cHO,cSO=cSO,cOO=cOO,cRS=cRS,cLS=cLS,pL=pL,T=T,NR=NR,NL=NL,rs=rs,pi=pi,zS=zS,zO=zO,zR=zR,K=K)
def variant(b,x,split,q=1):
 n=b['n'];s=b['s'];lam=b['lam'];h=b['B'];P=b['P'];k=b['k'];p=b['p'];o=b['o'];delta=b['delta'];a0=b['a0'];dO=b['dO'];dS=b['dS'];cHS=b['cHS'];cHO=b['cHO'];cSO=b['cSO'];cOO=b['cOO'];rs=b['rs'];pi=b['pi'];zS=b['zS'];zO=b['zO'];zR=b['zR'];f=b['f'];cRS=b['cRS'];cLS=b['cLS'];K=b['K'];T=b['T'];NR=b['NR'];NL=b['NL'];pL=b['pL']
 prim=[(cHS,[zS,a0+dS,(n-2)*(a0+dO)]),(cHO,[zO,F(0),(n-1)*(a0+dO)]),(cSO,[F(0),a0-(n-1)*x,(n-1)*(a0+x)]),(cOO,[F(0),F(0),F(1)])]
 # Short raw rows: rare-short first block, then low-short; cyclic O tails from predecessor.
 # Low-short groups: balanced f*split*K H-with-S counts, two possible row masses.
 m=f*split*K;floor=m.numerator//m.denominator;rho=m-floor
 W1=h/k+dS+(n-2)*dO;W2=h/k+(n-1)*dO
 y0=(floor*W1+(split*K-floor)*W2)/split;y1=y0+(W1-W2)/split
 n1=int(rho*NL);n0=NL-n1;eq(F(n1,NL),rho)
 raw=[(NR-1,zR,F(0),(n-2)*a0+(n-2)*dO),(1,zR,F(0),(n-2)*a0+(n-1)*dO)]
 # First low-short receives from last rare-short; arrange first group low floor if possible.
 if n0:
  raw.append((1,y0,F(0),(n-1)*a0+(n-2)*dO));n0-=1
 else:
  raw.append((1,y1,F(0),(n-1)*a0+(n-2)*dO));n1-=1
 raw.extend([(n0,y0,F(0),(n-1)*a0+(n-1)*dO),(n1,y1,F(0),(n-1)*a0+(n-1)*dO)])
 raw=[(cnt,H,S,O) for cnt,H,S,O in raw if cnt]
 caps=[(cnt,1-H-S-O,H,S,O) for cnt,H,S,O in raw]
 if min(cap for cnt,cap,H,S,O in caps)<=0:return None
 WS=cSO*(dS+(n-1)*x);WO=(n-1)*cSO*(dO-x)+n*cOO*dO
 totcap=sum(cnt*cap for cnt,cap,H,S,O in caps)/T;eq(totcap,WS+WO);gt(totcap,0)
 factor=sum(cnt*cap*cap for cnt,cap,H,S,O in caps)/(T*totcap)**2
 Bmat=[[q*pi[i] if i==j else F(0) for j in range(3)]for i in range(3)]
 for count,row in prim:
  eq(sum(row),1)
  for i in range(3):
   for j in range(3):Bmat[i][j]+=count*row[i]*row[j]
 for cnt,cap,H,S,O in caps:
  Y=[H,cap*WS/totcap,O+cap*WO/totcap];eq(sum(Y),1)
  for i in range(3):
   for j in range(3):Bmat[i][j]+=F(cnt,T)*Y[i]*Y[j]
 for i in range(3):eq(sum(Bmat[i]),pi[i]*(q+rs[i]))
 EH=(cHS*(zS*zS+W1*W1/split)+cHO*(zO*zO+W2*W2/split)+cRS*zR*zR)/p
 ES=(cHS*(a0+dS)**2+cSO*((a0-(n-1)*x)**2+(dS+(n-1)*x)**2*factor))/s
 EO=(((n-2)*cHS+(n-1)*cHO)*(a0+dO)**2+(n-1)*cSO*((a0+x)**2+(dO-x)**2*factor)+n*cOO*(a0*a0+dO*dO*factor)+((n-2)*cRS+(n-1)*cLS)*(a0*a0+dO*dO))/o
 return dict(e=[EH,ES,EO],B=Bmat,x=x,split=split,raw=raw,caps=caps,factor=factor)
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

stats=dict(banks=0,psd=0,full_score_tests=0,finite_above_previous_short=0,literal_tables=0,literal_rows=0,literal_cols=0,literal_rare_short=0,literal_low_short=0,cyclic_cells=0,rare_primary_no_tail=0)
samples=[]
params=[(2,F(1,4),F(1,3),F(49,100),F(1,2),F(125,113))]
for n in range(2,17):
 D=F(1,2);theta=F(1,2)-F(1,100*n);s=F(1,2*n);lam=F(4,3)*s;a0=F(1,n);C0=a0*(1-a0);c=2*(1-a0)
 lo=c*(lam/s)*D/(1+4*theta);hi=n*(1-theta)*C0*F(8,9);r=(lo+hi)/2;P=F(1,4)/r
 params.append((n,s,lam,theta,D,P))
for n,s,lam,theta,D,P in params:
 a0=F(1,n);C0=a0*(1-a0);c=2*(1-a0);B=1-D;t=lam/s-1
 gt(c*(lam/s)*P*D,B*B/2+2*theta*B);gt(B*B+2*theta*B,c*(lam/s)*P*D);gt(1-B*B/(n*(1-theta)*P*C0),t*t)
 K=100000*theta.denominator+1;k=n*(theta+(1-theta)*K);eq(k,int(k));k=int(k)
 st=setup(n,s,lam,theta,D,P,k);assert st
 for q in [1,2,10000]:
  R=feasible(st,q);assert R
  gap=R['e']-E(a0+st['delta']);gt(gap,0);gt(gap*gap,F(27,64)*n*C0*st['delta']**3);stats['finite_above_previous_short']+=1
  pi=st['pi'];rs=st['rs'];mass=[pi[i]*(q+rs[i]) for i in range(3)];mu=q+a0+st['delta'];ef=q+R['e']
  for v in [[1,0,0],[0,1,0],[0,0,1],[1,2,-3],[-1,8,9],[11,13,-7]]:
   Y2=sum(v[i]*v[j]*R['B'][i][j] for i in range(3) for j in range(3))
   rhs=ef*(sum(pi[i]*v[i]**2 for i in range(3))-sum(pi[i]*v[i] for i in range(3))**2)+sum(mass[i]*v[i] for i in range(3))**2/mu
   ge(rhs,Y2);stats['full_score_tests']+=1
  stats['psd']+=1
 stats['banks']+=1
 samples.append(dict(n=n,P=str(P),theta=str(theta),k=str(k),T=str(st['T']),NR=str(st['NR']),NL=str(st['NL']),limit_coeff_sq=str((c*lam/s)**2*P*D*D),previous_short_bound_sq=str(F(27,64)*n*C0)))
# Complete literal physical tables: all low-tail capacity, cyclic distinct-cell avoidance,
# rare-short full primary and its no-tail, balanced high groups and every actual Gram.
for n,s,lam,theta,D,P,k in [(2,F(1,4),F(1,3),F(3,7),F(1,2),F(1),18),(3,F(1,6),F(2,9),F(3,7),F(1,2),F(3,4),27)]:
 b=setup(n,s,lam,theta,D,P,k);r=feasible(b);assert r
 T=b['T'];NR=b['NR'];NL=b['NL'];K=b['K'];p,s,o=b['pi'];rs=b['rs'];a0=b['a0'];dS=b['dS'];dO=b['dO'];f=b['f'];zS=b['zS'];zO=b['zO'];zR=b['zR'];h=b['B'];N=NR+NL
 hc=int(p*T);sc=int(s*T);oc=T-hc-sc;hs=int(b['cHS']*T);ho=int(b['cHO']*T);so=sc-hs
 eq(hs+ho+NR,hc)
 HI=list(range(hc));SI=list(range(hc,hc+sc));OI=list(range(hc+sc,T))
 def literal(v,q=1):
  x=v['x'];split=v['split'];prim=[];used=[None]*T;off=0
  for j in range(hs):
   prim.append([(HI[j],zS),(SI[j],a0+dS)]+[(jj,a0+dO) for jj in OI[off:off+n-2]]);off+=n-2
  for j in range(ho):
   prim.append([(HI[hs+j],zO)]+[(jj,a0+dO) for jj in OI[off:off+n-1]]);off+=n-1
  for j in range(so):
   prim.append([(SI[hs+j],a0-(n-1)*x)]+[(jj,a0+x) for jj in OI[off:off+n-1]]);off+=n-1
  shortR=[];shortL=[]
  for j in range(NR):
   shortR.append([(HI[hs+ho+j],zR)]+[(jj,a0) for jj in OI[off:off+n-2]]);off+=n-2
  for j in range(NL):
   shortL.append([(jj,a0) for jj in OI[off:off+n-1]]);off+=n-1
  for j in range(off,oc,n):prim.append([(jj,a0) for jj in OI[j:j+n]])
  eq(F(len(prim),T),a0-(n-1)*b['delta'])
  for row in prim+shortR+shortL:
   for j,z in row:assert used[j] is None;used[j]=z
  eq(sum(x for x in used),a0*T+h/k*NR)
  HH=[];ng=NL//split;K1=split*K;fq,fr=divmod(hs,ng)
  eq(fq,int(f*split*K));eq(fr,hs-fq*ng);eq(ho,ng*K1-hs)
  for _ in range(split):
   a0off=b0off=0
   for j in range(ng):
    n1=fq+(j>=ng-fr)
    row=[(i,(h/k+dS+(n-2)*dO)/split) for i in HI[a0off:a0off+n1]]
    row.extend((i,(h/k+(n-1)*dO)/split) for i in HI[hs+b0off:hs+b0off+K1-n1])
    a0off+=n1;b0off+=K1-n1
    eq(len(row),K1);HH.append(row)
   eq(a0off,hs);eq(b0off,ho)
  eq(len(HH),NL)
  short=shortR+shortL;shortO=set(j for row in short for j,_ in row if j>=hc+sc)
  caprows=[];cap=[]
  for j in range(N):
   cyc=[(i,dO) for i,_ in short[(j-1)%N] if i>=hc+sc]
   eq(set(i for i,_ in short[j])&set(i for i,_ in cyc),set())
   row=short[j]+([] if j<NR else HH[j-NR])+cyc
   C=1-sum(z for i,z in row);gt(C,0)
   eq(len(set(i for i,z in row)),len(row));caprows.append(row);cap.append(C)
   stats['cyclic_cells']+=len(cyc)
   if j<NR: eq(sum(i<hc for i,z in row),1);eq(row[0][1],rs[0]);stats['rare_primary_no_tail']+=1
  sumcap=sum(cap);low=[]
  def typ(j):return 0 if j<hc else 1 if j<hc+sc else 2
  for j in SI+OI:
   W=rs[typ(j)]-used[j];ge(W,0)
   if j in shortO:eq(W,dO)
   elif W:low.append((j,W))
  eq(sum(W for _,W in low),sumcap)
  shortrows=[]
  for row,C in zip(caprows,cap):
   new=row+[(j,W*C/sumcap) for j,W in low]
   eq(sum(z for i,z in new),1);eq(len(set(i for i,z in new)),len(new));shortrows.append(new)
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
  stats['literal_rows']+=len(rows);stats['literal_tables']+=1;stats['literal_cols']+=T
  stats['literal_rare_short']+=NR;stats['literal_low_short']+=NL
  return er,B
 for V in r['V']:
  vv=[literal(v) for v in V['vv']];w=V['w'];eq([w*vv[0][0][i]+(1-w)*vv[1][0][i] for i in range(3)],V['e']);eq(mix(vv[0][1],vv[1][1],w),V['B'])
 gt(r['det'],0)
eq((F(4,3))**2*F(125,113)/4,F(500,1017));gt(F(500,1017),F(27,128))
print(json.dumps(dict(stats=stats,samples=samples,checks=checks),separators=(',',':')))
