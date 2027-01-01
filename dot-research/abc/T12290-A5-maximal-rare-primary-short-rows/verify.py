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

stats=dict(banks=0,psd=0,full_score_tests=0,cross_exact=0,finite_above_previous=0,literal_tables=0,literal_rows=0,literal_cols=0,literal_short_rows=0,literal_high_primary_and_tail=0,local_multiH_rows=0)
samples=[]
params=[(2,1,F(1,4),F(5,16),F(1,3),F(4))]
for n in range(2,17):
 j=n-1;D=F(1,n+1);B=1-D;a0=F(1,n);C0=a0*(1-a0);c=2*(1-a0)
 A=B*(B+2*j);Fj=(j+B)**2-j;t0=1-2*D*Fj/A;gt(t0,0);gt(1,t0)
 t=t0*F(999,1000);s=F(1,3*n);lam=s*(1+t)
 lo=max((B*B/2+2*j*B)/(c*(1+t)*D),Fj/(n*C0*(1-t*t)));hi=A/(c*(1+t)*D);gt(hi,lo);P=(lo+hi)/2
 params.append((n,j,s,lam,D,P))
for n,j,s,lam,D,P in params:
 B=1-D;a0=F(1,n);C0=a0*(1-a0);c=2*(1-a0);t=lam/s-1;Fj=(j+B)**2-j
 gt(c*(1+t)*P*D,B*B/2+2*j*B);gt(B*B+2*j*B,c*(1+t)*P*D);gt(1-Fj/(n*P*C0),t*t)
 k=100000*n*((n-1)*lam).denominator
 st=setup(n,j,s,lam,D,P,k);assert st
 for q in [1,2,10000]:
  R=feasible(st,q);assert R;gap=R['e']-E(a0+st['delta']);gt(gap,0);gt(gap*gap,n*C0*st['delta']**3);stats['finite_above_previous']+=1
  pi=st['pi'];rs=st['rs'];mass=[pi[i]*(q+rs[i]) for i in range(3)];mu=q+a0+st['delta'];ef=q+R['e']
  for v in [[1,0,0],[0,1,0],[0,0,1],[1,2,-3],[-1,8,9],[11,13,-7]]:
   Y2=sum(v[i]*v[j0]*R['B'][i][j0] for i in range(3) for j0 in range(3))
   rhs=ef*(sum(pi[i]*v[i]**2 for i in range(3))-sum(pi[i]*v[i] for i in range(3))**2)+sum(mass[i]*v[i] for i in range(3))**2/mu
   ge(rhs,Y2);stats['full_score_tests']+=1
  VV=[]
  for V in R['V']:
   w=V['w'];VV.append([w*V['vv'][0][key]+(1-w)*V['vv'][1][key] for key in ['cross','rawHtail']])
   for vv in V['vv']:
    ge(F(100*n*n,k),abs(vv['cross']/(st['delta']/n)-Fj))
    stats['cross_exact']+=1
  w=R['w'];cross,tail=[w*VV[0][i]+(1-w)*VV[1][i] for i in range(2)]
  CH=(q+rs[0])**2/mu-ef
  eq(R['C'][0][0],pi[0]**2*CH+tail-cross)
  stats['psd']+=1
 stats['banks']+=1
 samples.append(dict(n=n,j=j,P=str(P),k=str(k),T=str(st['T']),N=str(st['N']),limit_coeff_sq=str((c*(1+t))**2*P*D*D),previous_bound_sq=str(n*C0)))
# Full literal n2 mixed high primary + high tails in same row but all distinct columns.
b=setup(2,1,F(1,4),F(5,16),F(1,3),F(4),66);r=feasible(b);assert r
n=b['n'];j=b['j'];T=b['T'];N=b['N'];K=b['K'];p,s,o=b['pi'];rs=b['rs'];a0=b['a0'];dS=b['dS'];dO=b['dO'];f=b['f'];zS=b['zS'];zO=b['zO'];zR=b['zR'];h=b['B']
hc=int(p*T);sc=int(s*T);oc=T-hc-sc;hs=int(b['cHS']*T);ho=int(b['cHO']*T);so=sc-hs;eq(hs+ho+j*N,hc)
HI=list(range(hc));SI=list(range(hc,hc+sc));OI=list(range(hc+sc,T))
def literal(v,q=1):
 x=v['x'];split=v['split'];prim=[];used=[None]*T;off=0
 for k0 in range(hs):
  prim.append([(HI[k0],zS),(SI[k0],a0+dS)]+[(jj,a0+dO) for jj in OI[off:off+n-2]]);off+=n-2
 for k0 in range(ho):
  prim.append([(HI[hs+k0],zO)]+[(jj,a0+dO) for jj in OI[off:off+n-1]]);off+=n-1
 for k0 in range(so):
  prim.append([(SI[hs+k0],a0-(n-1)*x)]+[(jj,a0+x) for jj in OI[off:off+n-1]]);off+=n-1
 short=[]
 for k0 in range(N):
  short.append([(ii,zR) for ii in HI[hs+ho+j*k0:hs+ho+j*(k0+1)]]+[(ii,a0) for ii in OI[off:off+n-1-j]])
  off+=n-1-j
 for k0 in range(off,oc,n):prim.append([(jj,a0) for jj in OI[k0:k0+n]])
 eq(F(len(prim),T),a0-(n-1)*b['delta'])
 for row in prim+short:
  for ii,z in row:assert used[ii] is None;used[ii]=z
 eq(sum(used),a0*T+j*N*h/b['k'])
 HH=[];ng=N//split;K1=split*K;fq,fr=divmod(hs,ng);eq(ho,ng*K1-hs)
 for _ in range(split):
  ao=bo=0
  for i0 in range(ng):
   n1=fq+(i0>=ng-fr)
   row=[(ii,(h/b['k']+dS+(n-2)*dO)/split) for ii in HI[ao:ao+n1]]
   row.extend((ii,(h/b['k']+(n-1)*dO)/split) for ii in HI[hs+bo:hs+bo+K1-n1])
   ao+=n1;bo+=K1-n1;eq(len(row),K1);HH.append(row)
  eq(ao,hs);eq(bo,ho)
 eq(len(HH),N)
 caprows=[];cap=[];shortO=set(i for row in short for i,_ in row if i>=hc+sc)
 for i0 in range(N):
  cyc=[(i,dO) for i,_ in short[(i0-1)%N] if i>=hc+sc]
  eq(set(i for i,_ in short[i0])&set(i for i,_ in HH[i0]),set())
  row=short[i0]+HH[i0]+cyc;C=1-sum(z for i,z in row);gt(C,0);eq(len(set(i for i,z in row)),len(row))
  eq(sum(i<hc for i,z in short[i0]),j);eq(sum(z for i,z in short[i0] if i<hc),j*zR)
  caprows.append(row);cap.append(C);stats['literal_high_primary_and_tail']+=1
 def typ(i):return 0 if i<hc else 1 if i<hc+sc else 2
 low=[]
 for i in SI+OI:
  W=rs[typ(i)]-used[i];ge(W,0)
  if i in shortO:eq(W,dO)
  elif W:low.append((i,W))
 for row in short:
  for i,z in row:
   if i<hc:eq(rs[0]-used[i],0)
 sumcap=sum(cap);eq(sum(W for _,W in low),sumcap)
 shortrows=[]
 for row,C in zip(caprows,cap):
  new=row+[(i,W*C/sumcap) for i,W in low]
  eq(sum(z for i,z in new),1);eq(len(set(i for i,z in new)),len(new));shortrows.append(new)
 rows=[[(i,F(1))] for i in range(T) for _ in range(q)]+prim+shortrows
 B=[[F(0)]*3 for _ in range(3)];mass=[F(0)]*T;en=[F(0)]*T;cross=F(0)
 for ri,row in enumerate(rows):
  eq(len(set(i for i,z in row)),len(row));eq(sum(z for i,z in row),1)
  Y=[F(0)]*3
  for i,z in row:gt(z,0);mass[i]+=z;en[i]+=z*z;Y[typ(i)]+=z
  for k0 in range(3):
   for l0 in range(3):B[k0][l0]+=Y[k0]*Y[l0]/T
  if ri>=q*T+len(prim):cross+=(Y[0]*Y[0]-j*zR*zR)/T
 for i in range(T):eq(mass[i],q+rs[typ(i)])
 er=[sum(en[:hc])/hc-q,sum(en[hc:hc+sc])/sc-q,sum(en[hc+sc:])/oc-q]
 eq(er,v['e']);eq(B,v['B']);eq(cross,v['cross']);eq(F(len(rows),T),q+a0+b['delta'])
 stats['literal_rows']+=len(rows);stats['literal_tables']+=1;stats['literal_cols']+=T;stats['literal_short_rows']+=N
 return er,B
for V in r['V']:
 vv=[literal(v) for v in V['vv']];w=V['w'];eq([w*vv[0][0][i]+(1-w)*vv[1][0][i] for i in range(3)],V['e']);eq(mix(vv[0][1],vv[1][1],w),V['B'])
gt(r['det'],0)
# Direct higher-j local physical row cross formula, distinct cells.
for n in range(2,32):
 a0=F(1,n);j=n-1;bb=F(n,n+1);k=1000*n
 prim=[a0+bb/k]*j;tails=[bb/(n*10)]*10
 low=1-sum(prim)-sum(tails);gt(low,0)
 row=prim+tails+[low];eq(sum(row),1)
 H=sum(prim)+sum(tails);cross=H*H-sum(z*z for z in prim)
 eq(cross,((j+bb)/n+j*bb/k)**2-j*(a0+bb/k)**2)
 ge(F(10*n*n*n,k),abs(n*n*cross-((j+bb)**2-j)));stats['local_multiH_rows']+=1
# Closed lower formula algebra all n.
for n in range(2,100):
 j=n-1;D=F(1,n+1);B=1-D;A=B*(B+2*j);Fj=(j+B)**2-j;t=1-2*D*Fj/A
 val=4*D*A-4*D*D*Fj
 eq(val,F(4*(n**4+2*n**3+n**2-n-2),(n+1)**4));gt(t,0);gt(1,t)
eq(F(4*(2-1)*(2**4+2*2**3+2**2-2-2),2*3**4),F(64,81))
print(json.dumps(dict(stats=stats,samples=samples,literal_T=str(T),literal_N=str(N),checks=checks),separators=(',',':')))
