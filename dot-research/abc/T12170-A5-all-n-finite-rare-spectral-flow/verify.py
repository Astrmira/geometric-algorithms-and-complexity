from fractions import Fraction as F
from math import lcm
from itertools import product
import json
nG=3;a0=F(1,nG);C0=a0*(1-a0)
checks=0
def eq(a,b):global checks;assert a==b,(a,b);checks+=1
def ge(a,b):global checks;assert a>=b,(a,b);checks+=1
def gt(a,b):global checks;assert a>b,(a,b);checks+=1
def pd(A,strict=True):
 B=[row[:] for row in A];N=len(A)
 for i in range(N):
  d=B[i][i]
  if d<0 or strict and d==0:return False
  if d==0:
   if any(B[i][j] for j in range(i+1,N)):return False
  else:
   for j in range(i+1,N):
    for k in range(i+1,N):B[j][k]-=B[j][i]*B[i][k]/d
 return True
def model(P,h,b,x,u,L):
 r=len(P);D=1-sum(P[i]*h[i] for i in range(r));g=[u[i]+sum(x[i]) for i in range(r)]
 Q=[[C0*D*D]+[C0*D*P[i]-L[i] for i in range(r)]]
 for i in range(r):
  Q.append([C0*D*P[i]-L[i]]+[C0*P[i]*P[j]-P[i]*h[i]*P[j]*h[j]-a0*a0*b[i][j] for j in range(r)])
 return dict(r=r,P=P,h=h,b=b,x=x,u=u,L=L,D=D,g=g,G=sum(u),Q=Q)
def check(M,strict):
 P,h,b,x,u,L,D,g,r=(M[k] for k in ['P','h','b','x','u','L','D','g','r'])
 gt(D,0);eq(D+sum(P[i]*h[i] for i in range(r)),1);eq(sum(g),sum(u));gt(sum(u),0)
 for i in range(r):
  gt(P[i],0);gt(h[i],0);ge(L[i],0);ge(u[i],0);ge(P[i]*h[i]**2,u[i]);ge(2*nG*L[i],g[i]);eq(b[i][i],0)
  if strict:gt(L[i],0);gt(u[i],0);gt(P[i]*h[i]**2,u[i]);gt(2*nG*L[i],g[i])
  for j in range(r):
   eq(b[i][j],b[j][i]);ge(b[i][j],0);eq(x[i][j],-x[j][i])
   ge(x[i][j],-2*a0*b[i][j]*h[j]);ge(2*a0*b[i][j]*h[i],x[i][j])
   if strict and i!=j:gt(x[i][j],-2*a0*b[i][j]*h[j]);gt(2*a0*b[i][j]*h[i],x[i][j])
 assert pd(M['Q'],strict);return M
def dense(M,rho,eta):
 P,h,b,x,u,L,D,r=(M[k] for k in ['P','h','b','x','u','L','D','r'])
 t=[L[i]/(C0*D*P[i])-1 for i in range(r)]
 beta=[[b[i][j]/((nG-1)*P[i]*P[j]) for j in range(r)] for i in range(r)]
 R=[[C0-h[i]*h[j]-C0*beta[i][j]-C0*t[i]*t[j] for j in range(r)] for i in range(r)]
 PP=[v/rho for v in P];hh=[v*rho for v in h];tt=[v*rho for v in t]
 bbeta=[[rho*rho*beta[i][j]+((1-rho*rho) if i!=j else 0) for j in range(r)] for i in range(r)]
 bb=[[(nG-1)*bbeta[i][j]*PP[i]*PP[j] for j in range(r)] for i in range(r)]
 xx=[[rho*(1-eta)*x[i][j] for j in range(r)] for i in range(r)]
 uu=[rho*(1-eta)*u[i] if u[i] else eta*rho*P[i]*h[i]*h[i]/10 for i in range(r)]
 LL=[C0*D*PP[i]*(1+tt[i]) for i in range(r)]
 z=check(model(PP,hh,bb,xx,uu,LL),True);eq(z['D'],D)
 RR=[[C0-hh[i]*hh[j]-C0*bbeta[i][j]-C0*tt[i]*tt[j] for j in range(r)] for i in range(r)]
 for i in range(r):
  for j in range(r):eq(RR[i][j],rho*rho*R[i][j]+((1-rho*rho)*C0 if i==j else 0))
 return z
Z=F(0)
stats=dict(models=0,regularized=0,compressed_banks=0,configs=0,psd=0,literal_tables=0,literal_rows=0,literal_cols=0,nonzero_flow_rows=0,negative_g_models=0,multirare_row_decompositions=0,external_positive=0,external_negative=0)
def setup(M,k):
 r=M['r'];P,h,b,x,u,L,D,g,G=(M[a] for a in ['P','h','b','x','u','L','D','g','G'])
 s=F(1,2*nG);lam=[s*L[i]/(C0*D*P[i]) for i in range(r)];f=[(nG-1)*z for z in lam]
 if max(f)>=1:return None
 p=[P[i]/k for i in range(r)];o=1-s-sum(p);delta=F(1,k*k);c=2*(1-a0)
 if o<=0:return None
 LS=sum(g[i] if g[i]>=0 else lam[i]*g[i] for i in range(r));LO=G-LS;x0=(LS/s-G)/c
 dO=(abs(x0)+3)/k**3;dS=(D/k**2-o*dO)/s
 if dS<=0:return None
 rs=[a0+h[i]/k for i in range(r)]+[a0+dS,a0+dO];pi=p+[s,o]
 eq(sum(pi[i]*rs[i] for i in range(r+2)),a0+delta)
 row0=[]
 for i in range(r):
  for j in range(i+1,r):
   if b[i][j]:
    a=x[i][j]/(2*a0*b[i][j]*k)
    row0.append((b[i][j]*delta,[(i,a0+a),(j,a0-a)]+[(r+1,a0)]*(nG-2),True))
 pL=[p[i]-sum(b[i])*delta for i in range(r)]
 if min(pL)<=0:return None
 for i in range(r):
  aa=g[i]/(2*a0*f[i]*P[i]*k*k) if g[i]>=0 else g[i]/(2*a0*(nG-1)*P[i]*k*k)
  if g[i]>=0:
   row0.append((f[i]*pL[i],[(i,a0-aa),(r,a0+aa)]+[(r+1,a0)]*(nG-2),False))
   row0.append(((1-f[i])*pL[i],[(i,a0)]+[(r+1,a0)]*(nG-1),False))
  else:
   for count,withS in [(f[i]*pL[i],True),((1-f[i])*pL[i],False)]:
    lows=([(r,a0+aa)]+[(r+1,a0+aa)]*(nG-2)) if withS else [(r+1,a0+aa)]*(nG-1)
    row0.append((count,[(i,a0-(nG-1)*aa)]+lows,False))
 usedS=sum(cnt*sum(j==r for j,_ in row) for cnt,row,hh in row0)
 usedO=sum(cnt*sum(j==r+1 for j,_ in row) for cnt,row,hh in row0)
 so=s-usedS;oo=(o-usedO-(nG-1)*so)/nG
 if min(so,oo)<=0:return None
 splits=[]
 for i in range(r):
  j=2
  while P[i]*h[i]**2/j>=u[i]:j+=1
  splits.append(j)
 for cnt,row,hh in row0:
  for i,z in row:
   if not 0<z<=rs[i]:return None
 cnts=[cnt for cnt,row,hh in row0]+[so,oo]+pi+[a0]
 den=[(v*k*k).denominator for v in cnts]
 N=lcm(*den,*splits);T=N*k*k
 if any((P[i]*k).denominator!=1 for i in range(r)):return None
 return dict(M=M,k=k,r=r,rs=rs,pi=pi,delta=delta,s=s,lam=lam,x0=x0,rows0=row0,so=so,oo=oo,N=N,T=T,splits=splits)
def variant(B,xi,R,q=1,literal=False):
 r=B['r'];n=r+2;T=B['T'];N=B['N'];rs=B['rs'];pi=B['pi'];k=B['k'];M=B['M'];P=M['P'];x=xi/k**3
 rows=B['rows0']+[(B['so'],[(r,a0-(nG-1)*x)]+[(r+1,a0+x)]*(nG-1),False),(B['oo'],[(r+1,a0)]*nG,False)]
 eq(sum(cnt for cnt,_,_ in rows),a0)
 # Each row-slot is its own physical role. Record counts and primary/leftover.
 roles=[];bank=[[F(0)]*n for _ in range(n)];mtype=[F(0)]*n;energy=[F(0)]*n
 for i in range(n):bank[i][i]+=q*pi[i]
 for cnt,row,hh in rows:
  eq(sum(z for i,z in row),1);eq(cnt*T,int(cnt*T))
  Y=[F(0)]*n
  for i,z in row:
   gt(z,0);ge(rs[i],z);Y[i]+=z
   roles.append(dict(i=i,z=z,W=rs[i]-z,count=int(cnt*T),hh=hh))
   mtype[i]+=cnt;energy[i]+=cnt*z*z
  for i in range(n):
   for j in range(n):bank[i][j]+=cnt*Y[i]*Y[j]
 eq(mtype,pi)
 # Physical role counts assigned to equal integer groups, each pass disjoint.
 group_shapes=[]
 for i in range(r):
  spl=R[i];ng=N//spl;eq(ng*spl,N);K=int(P[i]*spl*k);eq(K,P[i]*spl*k)
  groups=[{} for _ in range(ng)];rem=[K]*ng
  for idx,a in enumerate(roles):
   if a['i']!=i or not a['hh']:continue
   whole,extra=divmod(a['count'],ng)
   for j in range(ng):
    cnt=whole+(j<extra)
    if cnt:groups[j][idx]=cnt;rem[j]-=cnt
    ge(rem[j],0)
  for idx,a in enumerate(roles):
   if a['i']!=i or a['hh']:continue
   left=a['count']
   for j in range(ng):
    cnt=min(left,rem[j])
    if cnt:groups[j][idx]=cnt;rem[j]-=cnt;left-=cnt
   eq(left,0)
  eq(rem,[0]*ng)
  group_shapes.append(groups*spl)
  energy[i]+=sum(F(a['count'],T)*a['W']**2/spl for a in roles if a['i']==i)
 # Actual tail mass vectors and residual capacities.
 tails=[];caps=[]
 for j in range(N):
  Y=[F(0)]*n
  for i in range(r):
   Y[i]=sum(cnt*roles[idx]['W']/R[i] for idx,cnt in group_shapes[i][j].items())
  cap=1-sum(Y)
  if cap<=0:return None
  caps.append(cap);tails.append(Y)
 lowW=[sum(a['count']*a['W'] for a in roles if a['i']==i) for i in [r,r+1]]
 eq(sum(caps),sum(lowW));gt(sum(caps),0)
 factor=sum(c*c for c in caps)/sum(caps)**2
 for i in [r,r+1]:energy[i]+=sum(F(a['count'],T)*a['W']**2*factor for a in roles if a['i']==i)
 for cap,Y in zip(caps,tails):
  Y[r]=lowW[0]*cap/sum(caps);Y[r+1]=lowW[1]*cap/sum(caps)
  eq(sum(Y),1)
  for i in range(n):
   for j in range(n):bank[i][j]+=Y[i]*Y[j]/T
 mu=q+a0+B['delta']
 for i in range(n):eq(sum(bank[i]),pi[i]*(q+rs[i]))
 en=[energy[i]/pi[i] for i in range(n)]
 data=dict(e=en,B=bank,x=xi,R=R,tails=tails,roles=roles,rows=rows,groups=group_shapes,caps=caps)
 if literal:literal_check(B,data,q)
 return data
def literal_check(B,V,q):
 r=B['r'];n=r+2;T=B['T'];N=B['N'];pi=B['pi'];rs=B['rs'];roles=V['roles'];rows0=V['rows'];groups=V['groups'];R=V['R'];caps=V['caps']
 pools=[];start=0
 for p0 in pi:
  stop=start+int(p0*T);pools.append(list(range(start,stop)));start=stop
 eq(start,T)
 coltype=[i for i,pool in enumerate(pools) for _ in pool]
 off=[0]*n;rp=[];leftover=[None]*T
 for a in roles:
  i=a['i'];ids=pools[i][off[i]:off[i]+a['count']];off[i]+=a['count'];eq(len(ids),a['count']);rp.append(ids)
  for j in ids:leftover[j]=a['W']
 eq(off,[len(x) for x in pools])
 primary=[];j0=0
 for cnt,row,hh in rows0:
  N0=int(cnt*T)
  if hh:stats['nonzero_flow_rows']+=N0
  for j in range(N0):primary.append([(rp[j0+i][j],z) for i,(typ,z) in enumerate(row)])
  j0+=len(row)
 eq(len(primary),T//nG)
 tail=[[] for _ in range(N)]
 for i in range(r):
  ng=N//R[i]
  for pas in range(R[i]):
   offrole={idx:0 for idx,a in enumerate(roles) if a['i']==i}
   for jj in range(ng):
    j=pas*ng+jj
    for idx,cnt in groups[i][j].items():
     ids=rp[idx][offrole[idx]:offrole[idx]+cnt];offrole[idx]+=cnt
     eq(len(ids),cnt);tail[j].extend((col,leftover[col]/R[i]) for col in ids)
   for idx,val in offrole.items():eq(val,len(rp[idx]))
 totalcap=sum(caps)
 for j in range(N):
  cap=caps[j]
  for typ in [r,r+1]:
   tail[j].extend((i,leftover[i]*cap/totalcap) for i in pools[typ] if leftover[i])
 rows=[[(j,F(1))] for j in range(T) for _ in range(q)]+primary+tail
 mass=[F(0)]*T;en=[F(0)]*T;G=[[F(0)]*n for _ in range(n)]
 for row in rows:
  eq(len(set(i for i,z in row)),len(row));eq(sum(z for i,z in row),1)
  Y=[F(0)]*n
  for j,z in row:ge(z,0);mass[j]+=z;en[j]+=z*z;Y[coltype[j]]+=z
  for i in range(n):
   for j in range(n):G[i][j]+=Y[i]*Y[j]/T
 for j in range(T):eq(mass[j],q+rs[coltype[j]])
 eq([sum(en[i] for i in pools[j])/len(pools[j])-q for j in range(n)],V['e']);eq(G,V['B'])
 stats['literal_rows']+=len(rows);stats['literal_cols']+=T;stats['literal_tables']+=1
def mg(arrays,weights):
 n=len(arrays[0]);return [[sum(w*a[i][j] for w,a in zip(weights,arrays)) for j in range(n)]for i in range(n)]
def feasibility(B,q=1,literal=False):
 r=B['r'];M=B['M'];N=B['N'];k=B['k'];p=B['pi'];rs=B['rs'];V=[]
 for conf in product(*[(1,z) for z in B['splits']]):
  vv=[variant(B,B['x0']+sign,conf,q,literal) for sign in [-1,1]]
  if None in vv:return None
  df=[v['e'][r]-v['e'][r+1] for v in vv]
  if not df[0]>0>df[1]:return None
  w=-df[1]/(df[0]-df[1]);gt(w,0);gt(1,w)
  ee=[w*vv[0]['e'][i]+(1-w)*vv[1]['e'][i] for i in range(r+2)]
  for i in range(r):eq(vv[0]['e'][i],vv[1]['e'][i])
  eq(ee[r],ee[r+1]);V.append(dict(R=conf,e=ee,B=mg([v['B'] for v in vv],[w,1-w])))
 lo=min(v['e'][r] for v in V);hi=max(v['e'][r] for v in V)
 Ehi=[];Elo=[]
 for i in range(r):
  A=set(v['e'][i] for v in V if v['R'][i]==1);B0=set(v['e'][i] for v in V if v['R'][i]!=1)
  eq(len(A),1);eq(len(B0),1);Ehi.append(A.pop());Elo.append(B0.pop())
  if not Elo[-1]<lo<=hi<Ehi[-1]:return None
 def endpoint(E):
  th=[(E-Elo[i])/(Ehi[i]-Elo[i]) for i in range(r)];ws=[]
  for v in V:
   w=F(1)
   for i in range(r):w*=th[i] if v['R'][i]==1 else 1-th[i]
   ws.append(w)
  eq(sum(ws),1)
  for w in ws:gt(w,0)
  ee=[sum(w*v['e'][i] for w,v in zip(ws,V)) for i in range(r+2)]
  eq(ee[:r],[E]*r);eq(ee[r],ee[r+1])
  return ee,mg([v['B'] for v in V],ws)
 A,GA=endpoint(lo);C,GC=endpoint(hi);da=A[r]-lo;dc=C[r]-hi;ge(da,0);ge(0,dc)
 w=-dc/(da-dc) if da!=dc else F(1)
 ge(w,0);ge(1,w);ee=[w*A[i]+(1-w)*C[i] for i in range(r+2)];eq(ee,[ee[0]]*(r+2))
 G=mg([GA,GC],[w,1-w]);e=ee[0];mu=q+a0+B['delta'];mass=[p[i]*(q+rs[i]) for i in range(r+2)]
 Fmat=[[mass[i]*mass[j]/mu+(q+e)*(p[i]*(i==j)-p[i]*p[j])-G[i][j] for j in range(r+2)] for i in range(r+2)]
 for i in range(r+2):eq(sum(Fmat[i]),0)
 principal=[row[:r+1] for row in Fmat[:r+1]]
 if not pd(principal,True):return None
 stats['configs']+=len(V);stats['psd']+=1
 return dict(e=e,Fmat=Fmat,weights=[w,1-w])

samples=[]
for n0 in [3,4,6,10]:
 nG=n0;a0=F(1,nG);C0=a0*(1-a0)
 P=[F(1),F(1)];h=[a0/2,a0];D=1-sum(h)
 b=[[Z,(nG-1)*(1-h[0]*h[1]/C0)],[(nG-1)*(1-h[0]*h[1]/C0),Z]]
 u=[F(3,4)*z*z for z in h];x=[[Z,-2*u[0]],[2*u[0],Z]];L=[C0*D]*2
 M=check(model(P,h,b,x,u,L),True);stats['models']+=1
 if min(M['g'])<0:stats['negative_g_models']+=1
 for k in [100,1000]:
  B=setup(M,k);assert B
  for q in [1,10000]:
   rr=feasibility(B,q);assert rr;gt(rr['e'],a0*a0);stats['compressed_banks']+=1
  samples.append(dict(n=nG,k=k,T=B['T'],N=B['N'],objective=str(M['G']),scaled_energy=str((rr['e']-a0*a0)*k**3)))
 # Exact singular boundary regularization for this n, with two equal rare types.
 hh=[a0/2,a0/2];DD=1-sum(hh);BB=check(model(P,hh,[[Z,Z],[Z,Z]],[[Z,Z],[Z,Z]],[z*z for z in hh],[C0*DD]*2),False)
 DD0=dense(BB,F(9,10),F(1,100));stats['regularized']+=1
# Literal real degree-three paired rare model.
nG=3;a0=F(1,3);C0=a0*(1-a0);P=[F(1),F(1)];h=[a0/2,a0];D=1-sum(h)
b=[[Z,F(3,2)],[F(3,2),Z]];u=[F(3,4)*z*z for z in h];x=[[Z,-2*u[0]],[2*u[0],Z]];L=[C0*D]*2
M=check(model(P,h,b,x,u,L),True)
for k in [12,16,20,24,30,36,48,60]:
 B=setup(M,k);rr=feasibility(B) if B else None
 if rr:break
assert rr
lit=feasibility(B,literal=True);assert lit;eq(lit['e'],rr['e'])
# Actual multirare row slot-pair decomposition, including unmatched positive
# rare sources and vanishing-order negative rare leftovers.
from random import Random
rng=Random(29)
for nG in [3,4,5,8]:
 a0=F(1,nG);eps=F(1,100)
 for j in range(100):
  nr=rng.randint(2,nG);types=[rng.randrange(3) for _ in range(nr)]
  yy=[F(rng.randint(-10,12),20000) for _ in range(nr)]
  if nr==nG:yy[-1]=-sum(yy[:-1])
  # If low exists, arrange low shifts to exactly balance, keeping rare bounded.
  elif sum(yy)<0:yy[-1]+= -sum(yy)-eps*eps/2
  low=[-sum(yy)/max(1,nG-nr)]*(nG-nr)
  eq(sum(yy)+sum(low),0)
  for z in yy+low:gt(a0+z,0)
  pos={i:y for i,y in enumerate(yy) if y>0};neg={i:-y for i,y in enumerate(yy) if y<0}
  flow={};net=[F(0)]*nr
  for i in list(pos):
   for j in list(neg):
    u=min(pos[i],neg[j])
    if u:flow[(i,j)]=u;pos[i]-=u;neg[j]-=u;net[i]+=u;net[j]-=u
  for (i,j),u in flow.items():ge(yy[i],u);ge(-yy[j],u)
  for i in range(nr):eq(yy[i],net[i]+pos.get(i,0)-neg.get(i,0))
  eq(sum(net),0);eq(sum(pos.values())-sum(neg.values()),sum(yy))
  if sum(pos.values()):stats['external_positive']+=1
  if sum(neg.values()):
   eq(sum(neg.values()),-sum(yy));ge(sum(max(F(0),v) for v in low),sum(neg.values()));stats['external_negative']+=1
  stats['multirare_row_decompositions']+=1
print(json.dumps(dict(stats=stats,literal_k=k,literal_T=B['T'],literal_N=B['N'],samples=samples,checks=checks),separators=(',',':')))
