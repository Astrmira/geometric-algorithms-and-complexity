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
rng=Random(2027010126)
stats=dict(valid_dominated_fair_nonpure_banks=0,valid_nonpure_scores=0,valid_bad_mixture=0,literal_arrays=0,literal_rows=0,good_nonpure_cols=0,bad_cols=0,far_margin_ge_one=0,regular_short_rows=0,irregular_short_rows=0,regular_slots=0,actual_score_tests=0,packed_checks=0,cutoff_charge_rows=0,cap_jensen=0)
# True fair PSD bank controls, adding actual nonpure unit-row pairs within each type.
# Every type can be repeated to even width. Each row pair becomes (1-a,a)
# and (a,1-a), preserving type row scores exactly, each column loses
# 2q a(1-a) energy. Mixture of a tiny nonpure transform and a rare all-bad
# transform yields exact common energy and full PSD with bad roles.
for n in range(2,17):
 j=n-1;D=F(1,n+1);B=1-D;a0=F(1,n);C0=a0*(1-a0);c=2*(1-a0)
 A=B*(B+2*j);Fj=(j+B)**2-j;t=(1-2*D*Fj/A)*F(999,1000);s=F(1,3*n);lam=s*(1+t)
 lo=max((B*B/2+2*j*B)/(c*(1+t)*D),Fj/(n*C0*(1-t*t)));hi=A/(c*(1+t)*D);P=(lo+hi)/2
 k=100000*n*((n-1)*lam).denominator
 b=setup(n,j,s,lam,D,P,k,2);assert b
 for q in (1,2,7):
  R=feasible(b,q);assert R;g=R['e']-a0*a0;gt(g,0)
  for p in b['pi']:eq(int(p*b['T'])%2,0)
  al= b['delta']**2/(100*q); ab=F(1,4); f=b['delta']**2/(100*q)
  while True:
   l=2*q*((1-f)*al*(1-al)+f*ab*(1-ab))
   C=[[R['C'][i][j0]-l*(b['pi'][i]*(i==j0)-b['pi'][i]*b['pi'][j0]) for j0 in range(3)] for i in range(3)]
   if l<g/4 and min(C[0][0],C[1][1],C[0][0]*C[1][1]-C[0][1]**2)>0:break
   al/=2;f/=2
  for a in (al,ab):
   row1=[1-a,a];row2=[a,1-a]
   eq(sum(row1),1);eq(sum(row2),1)
   eq(row1[0]+row2[0],1);eq(row1[1]+row2[1],1)
   eq(1-(row1[0]**2+row2[0]**2),2*a*(1-a))
  # Actual transformation gives common raw type e-l; unchanged type Gram B.
  pi=b['pi'];rs=b['rs'];m=[pi[i]*(q+rs[i]) for i in range(3)];mu=q+a0+b['delta'];ef=q+R['e']-l
  for i in range(3):
   eq(sum(C[i]),0)
   for j0 in range(3):eq(C[i][j0],m[i]*m[j0]/mu+ef*(pi[i]*(i==j0)-pi[i]*pi[j0])-R['B'][i][j0])
  for w in [(1,0,0),(0,1,0),(0,0,1),(1,-2,3),(9,5,-4),(-2,-5,-7)]:
   ge(sum(C[i][j0]*w[i]*w[j0] for i in range(3) for j0 in range(3)),0)
   stats['valid_nonpure_scores']+=1
  gt(R['e']-l-E(a0+b['delta']),0)
  gt(f,0);gt(ab,F(1,100*n*n));gt(al,0)
  stats['valid_dominated_fair_nonpure_banks']+=1;stats['valid_bad_mixture']+=1

# Fully literal sparse arrays with far columns whose residual margins exceed 1,
# many truly nonpure good N columns and some bad N columns.
# No artificial assertion of covariance domination for these adverse geometry controls.
for n in range(2,8):
 for q in (1,2,3):
  a0=F(1,n);tau=F(1,20*n*n);T=100*n*n
  R=[{c:F(1)} for c in range(T) for _ in range(q)]
  R.extend({i:a0 for i in range(c,c+n)} for c in range(0,T,n))
  Erows=[len(R),len(R)+1];R.extend([{0:F(1)},{0:F(1)}])
  R.append({c:F(1,T-1) for c in range(1,T)}) # true regular all-tail row
  def swap(r,s,c,d,t):
   # decrease (r,c),(s,d), increase (r,d),(s,c)
   ge(R[r].get(c,0),t);ge(R[s].get(d,0),t)
   for k,v,w in [(r,c,-t),(s,d,-t),(r,d,t),(s,c,t)]:
    R[k][v]=R[k].get(v,F(0))+w
    if not R[k][v]:del R[k][v]
  # Large loss on six actual N columns; many tiny nonpure near-unit pairs.
  for c in range(1,25,2):
   for ii in range(q):swap(c*q+ii,(c+1)*q+ii,c,c+1,F(1,4) if c<7 else tau/10)
  # One E-rich row contains a genuinely good tail, other has a bad large-shift col.
  for e,c,t in [(Erows[0],31,tau/10),(Erows[1],32,a0/3)]:
   swap(e,q*T+c//n,0,c,t)
  C=[[] for _ in range(T)];mass=[F(0)]*T;en=[F(0)]*T
  for k,row in enumerate(R):
   eq(sum(row.values()),1)
   for c,v in row.items():gt(v,0);C[c].append((v,k));mass[c]+=v;en[c]+=v*v
  d=[m-q-a0 for m in mass];delta=F(len(R),T)-q-a0
  eq(sum(d),delta*T);ge(min(d),0);gt(d[0]+a0,1);stats['far_margin_ge_one']+=1
  dmax=max(d[1:]);ge(tau,dmax)
  good=[];bad=[];U={};W={};z={};x={};prows={};unit={}
  for c in range(1,T):
   col=sorted(C[c],reverse=True);u=sum(1-v for v,k in col[:q]);zz,k=col[q];ww=sum(v for v,k2 in col[q+1:])
   eq(zz,a0+d[c]+u-ww)
   r=a0+d[c];ge(q+r*r-en[c],(1-r)*u+r*ww);stats['packed_checks']+=1
   if max(u,ww)>tau:
    bad.append(c);gt(u+ww,tau);gt(-a0*tau/4,en[c]-q-a0*a0);continue
   good.append(c);U[c]=u;W[c]=ww;z[c]=zz;x[c]=zz-a0
   if u:stats['good_nonpure_cols']+=1
   prows.setdefault(k,[]).append(c)
   for v,rr in col[:q]:
    eq(rr in unit,False);unit[rr]=(c,v)
  gs=set(good);bs=set(bad);stats['bad_cols']+=len(bs);gt(len(bs),0)
  eq(set(unit)&set(prows),set())
  unitmass=sum(1-v for c,v in unit.values());eq(unitmass,sum(U.values()))
  full=[];short=[]
  for k,row in enumerate(R):
   if k in unit:continue
   cs=prows.get(k,[]);ge(n,len(cs))
   if len(cs)==n:full.append(k)
   else:short.append(k);ge(1-a0/2,sum(z[c] for c in cs))
  BF=sum(1-sum(z[c] for c in prows[k]) for k in full)
  eq(BF,-sum(x[c] for k in full for c in prows[k]))
  ps=sum(max(x[c],0) for k in short for c in prows.get(k,[]))
  ns=sum(max(-x[c],0) for k in short for c in prows.get(k,[]))
  Ug=sum(U.values());X=sum(x.values());Wg=sum(W.values())
  eq(X,ps-ns-BF);eq(Wg,sum(d[c] for c in gs)+Ug-X)
  # Real raw equality with near-units and physical tails (no fake cells).
  unit_sq=sum((1-v)**2 for c,v in unit.values())
  tail_sq=F(0)
  for c in good:
   col=sorted(C[c],reverse=True);tail_sq+=sum(v*v for v,k in col[q+1:])
  eq(sum(en[c]-q-a0*a0 for c in good),-2*Ug+unit_sq+2*a0*X+sum(v*v for v in x.values())+tail_sq)
  ge(10*n*dmax*sum(d[c] for c in gs)+10*n*tau*(Ug+BF+ns),sum(v*v for v in x.values()))
  ge(30*n*dmax*sum(d[c] for c in gs)+30*n*tau*(Ug+BF+ns),tail_sq)
  # Actual row charges, regular capacities, exact weighted distinct-column Cross.
  kappa=F(1,4);reg=[];irreg=[];slot=0;regY=F(0);regX=F(0);regExtra=F(0);alltail={}
  for k,row in enumerate(R):
   alltail[k]=[(c,v) for c,v in row.items() if c in gs and c not in prows.get(k,[]) and (k not in unit or unit[k][0]!=c)]
  for k in short:
   row=R[k];cs=prows.get(k,[]);tail=alltail[k];Y=sum(v for c,v in tail);extra=row.get(0,0)+sum(row.get(c,0) for c in bs)
   ell=n-len(cs);eq(Y,a0*ell-sum(x[c] for c in cs)-extra)
   if cs:
    em=row.get(0,0);bm=sum(row.get(c,0) for c in bs)
    ge(max(em,bm,Y),a0/6)
    if em>=a0/6:
     ge(F(12,a0*a0)*em*sum(d[c]*z[c] for c in cs),sum(d[c] for c in cs))
    stats['cutoff_charge_rows']+=1
   if extra<=kappa*a0:
    reg.append(k);slot+=ell;regY+=Y;regX+=sum(x[c] for c in cs);regExtra+=extra
    # Virtual splitting, preserve row score after replacing real primaries by a0
    # and truncating tail mass if necessary.
    for it in range(3):
     ww={c:F(1+(c+it)%7,7) for c,v in tail+[(c,z[c]) for c in cs]}
     wsum=sum(ww[c]*v for c,v in tail)+sum(ww[c]*row[c] for c in cs)
     cross=wsum**2-sum((ww[c]*row[c])**2 for c in ww)
     ycap=min(Y,a0*ell);tail2=[(c,v*ycap/Y) for c,v in tail] if Y else []
     # Place primary counts up to n-1 per slot, pour tails independently.
     sv=[F(0)]*ell;td=[F(0)]*ell;diag=F(0)
     for u,c in enumerate(cs):sv[u//(n-1)]+=a0*ww[c];diag+=(a0*ww[c])**2
     pos=0
     for c,v in tail2:
      while v:
       if td[pos]==a0:pos+=1
       put=min(v,a0-td[pos]);td[pos]+=put;sv[pos]+=put*ww[c];v-=put
     oldprim=sum(ww[c]*z[c] for c in cs);newprim=sum(ww[c]*a0 for c in cs)
     realdiag=sum((ww[c]*z[c])**2 for c in cs);rawdiag=sum((ww[c]*v)**2 for c,v in tail)
     err=abs((oldprim+sum(ww[c]*v for c,v in tail))**2-(newprim+sum(ww[c]*v for c,v in tail))**2)+abs(realdiag-diag)+rawdiag
     ge(cross+err,sum(v*v for v in sv)-diag);ge(cross,0)
     stats['actual_score_tests']+=1
   else:irreg.append(k)
  eq(a0*slot,regY+regX+regExtra)
  ge(kappa*a0*len(reg),regExtra);ge(Wg+sum(abs(x[c]) for k in short for c in prows.get(k,[])),(1-kappa)*a0*slot)
  if reg:
   for residue in range(3):
    y=[sum(v for c,v in alltail[k] if c%3==residue) for k in reg];ge(len(reg)*sum(v*v for v in y),sum(y)**2);stats['cap_jensen']+=1
  stats['regular_slots']+=slot;stats['regular_short_rows']+=len(reg);stats['irregular_short_rows']+=len(irreg)
  stats['literal_arrays']+=1;stats['literal_rows']+=len(R)
print(json.dumps(dict(stats=stats,checks=checks),sort_keys=True))
