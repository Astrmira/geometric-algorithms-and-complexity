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
from collections import defaultdict, deque
rng=Random(2027010134)
stats=dict(literal_rows=0,literal_tables=0,literal_cols=0,literal_short_rows=0,literal_high_primary_and_tail=0,random_type_networks=0,paths_retained=0,full_row_controls=0,actual_pair_charges=0,short_row_controls=0,actual_thinning_scores=0,source_identity_checks=0,true_fair_banks=0)
def decompose(r,e,f,d,b):
 # Independent path decomposition, marked origin and terminal.
 # Add two source and sink marker vertices per type, a common start/end.
 N=len(r); ss=4*N; tt=ss+1
 edges=defaultdict(F)
 def add(u,v,a):
  ge(a,0)
  if a:edges[u,v]+=a
 used=defaultdict(F);source=[F(0)]*N;demand=[F(0)]*N
 for i in range(N):
  add(ss,N+i,r[i]);add(N+i,i,r[i])
  add(ss,2*N+i,e[i]);add(2*N+i,i,e[i])
  add(i,3*N+i,d[i]);add(3*N+i,tt,d[i])
  # waste direct edge; vertex i distinguishes it from demand marker.
  add(i,tt,b[i])
  eq(r[i]+e[i]+sum(f[j][i] for j in range(N)),d[i]+b[i]+sum(f[i]))
  for j in range(N):
   if i!=j:add(i,j,f[i][j])
 while any(a for (u,v),a in edges.items() if u==ss):
  pred={ss:None};queue=deque([ss])
  while queue and tt not in pred:
   u=queue.popleft()
   for (u0,v),a in list(edges.items()):
    if u0==u and a and v not in pred:pred[v]=u;queue.append(v)
  assert tt in pred
  path=[tt]
  while path[-1]!=ss:path.append(pred[path[-1]])
  path=path[::-1];pairs=list(zip(path,path[1:]));v=min(edges[p] for p in pairs);gt(v,0)
  for p in pairs:edges[p]-=v
  if N<=path[1]<2*N and 3*N<=path[-2]<4*N:
   i=path[1]-N;j=path[-2]-3*N
   source[i]+=v;demand[j]+=v
   for a,c in pairs:
    if a<N and c<N:used[a,c]+=v
   stats['paths_retained']+=1
 ge(sum(source),sum(d)-sum(e));eq(sum(source),sum(demand))
 for i in range(N):
  ge(r[i],source[i]);ge(d[i],demand[i])
  eq(source[i]+sum(used[j,i] for j in range(N)),demand[i]+sum(used[i,j] for j in range(N)))
  for j in range(N):ge(f[i][j],used[i,j])
 return source,demand,used
for _ in range(500):
 N=rng.randint(2,12);r=[F(0)]*N;e=r.copy();d=r.copy();b=r.copy();f=[[F(0)]*N for i in range(N)]
 for t in range(35):
  path=[rng.randrange(N) for j in range(rng.randint(1,6))]
  a=F(rng.randint(1,20),64)
  (r if rng.randrange(3) else e)[path[0]]+=a
  (d if rng.randrange(3) else b)[path[-1]]+=a
  for i,j in zip(path,path[1:]):f[i][j]+=a
 for t in range(5):
  path=[rng.randrange(N) for j in range(3)];a=F(rng.randint(1,20),64)
  for i,j in zip(path,path[1:]+path[:1]):f[i][j]+=a
 ss,dd,ff=decompose(r,e,f,d,b);w=[F(rng.randrange(25),24) for i in range(N)]
 ge(sum(w[i]*ff[i,j] for i in range(N) for j in range(N)),sum(w[i]*(ss[i]-d[i]) for i in range(N)))
 stats['random_type_networks']+=1
# Local full-row matches with actual distinct-column entries.
def matching(x,d,a0):
 y=[min(x[i],d[i]) for i in range(len(x))]
 pos=[[i,v] for i,v in enumerate(y) if v>0];neg=[[i,-v] for i,v in enumerate(y) if v<0]
 q=[];rp=rn=0
 while rp<len(pos) and rn<len(neg):
  a=min(pos[rp][1],neg[rn][1]);gt(a,0);i=neg[rn][0];j=pos[rp][0];assert i!=j
  q.append((i,j,a));pos[rp][1]-=a;neg[rn][1]-=a
  if not pos[rp][1]:rp+=1
  if not neg[rn][1]:rn+=1
 eq(rp,len(pos));eq(len(set((i,j) for i,j,v in q)),len(q))
 return y,q
for n in range(2,18):
 a0=F(1,n);eps=F(1,100*n*n);A=F(2);tau=F(1,20*n);ct=(1-tau/a0)**2
 for t in range(80):
  d=[A*eps*F(rng.randint(0,16),16) for i in range(n)]
  U=[eps*F(rng.randint(0,16),16) for i in range(n)]
  x=[F(0)]*n
  # choose positive shifts in a proper subset and one donor absorbs all,
  # optionally extra missing mass representing true filler distinct cell.
  donor=rng.randrange(n)
  for j in range(n):
   if j!=donor:x[j]=(d[j]+U[j])*F(rng.randrange(17),16)
  x[donor]=-sum(x[j] for j in range(n) if j!=donor)-eps/4
  if -x[donor]>tau:continue
  z=[a0+v for v in x];w=[v/(A*eps) for v in d]
  ge(min(z),a0-tau);eq(sum(z)+eps/4,1)
  yp,qs=matching(x,d,a0);ge(sum(U),sum(a-b for a,b in zip(x,yp)))
  actual=sum(2*w[i]*w[j]*z[i]*z[j] for i,j,y in qs);rhs=F(0)
  for i,j,y in qs:
   ge(d[j],y);f=2*a0*y
   ge(2*w[i]*w[j]*z[i]*z[j],a0*ct*w[i]*f/(A*eps))
   rhs+=a0*ct*w[i]*f/(A*eps);stats['actual_pair_charges']+=1
  ge(actual,rhs);ge(sum((w[i]*z[i]) for i in range(n))**2-sum((w[i]*z[i])**2 for i in range(n)),actual)
  for i in range(n):
   # unit loss pays clipping exactly, with actual q=1 near-unit and tail.
   W=d[i]+U[i]-x[i];ge(W,0);eq((1-U[i])+z[i]+W,1+a0+d[i])
   ge(0,-2*U[i]+U[i]**2+2*a0*(x[i]-yp[i]))
  stats['full_row_controls']+=1
# Arbitrary real short rows, utilization beta on actual primary cells.
for n in range(2,18):
 a0=F(1,n);A=F(2);eps=F(1,200*n*n)
 for t in range(90):
  ell=rng.randint(1,n);k=n-ell
  d=[A*eps*F(rng.randint(1,16),16) for i in range(k)]
  x=[v*F(rng.randrange(17),16) for v in d];z=[a0+v for v in x];w=[v/(A*eps) for v in d]
  beta=[x[i]/d[i]*F(rng.randrange(17),16) for i in range(k)]
  cap=1-sum(z);ge(cap,0);K=rng.randint(1,12)
  # tails from other physical columns, and some ordinary filler
  tails=[cap*F(rng.randint(1,5),100*K) for i in range(K)]
  tw=[F(rng.randrange(17),16) for i in range(K)]
  ge(cap,sum(tails));actual=(sum(w[i]*z[i] for i in range(k))+sum(tw[i]*tails[i] for i in range(K)))**2-sum((w[i]*z[i])**2 for i in range(k))-sum((tw[i]*tails[i])**2 for i in range(K))
  score=sum(w[i]*beta[i]*z[i] for i in range(k))+sum(tw[i]*tails[i] for i in range(K))
  thin=score*score-sum((w[i]*beta[i]*z[i])**2 for i in range(k))-sum((tw[i]*tails[i])**2 for i in range(K));ge(actual,thin);ge(thin,0)
  vs=[F(0)]*ell;fill=[F(0)]*ell
  for i in range(k):vs[i//(n-1)]+=a0*w[i]*beta[i]
  pos=0
  for i,v in enumerate(tails):
   while v:
    if fill[pos]==a0:pos+=1
    amt=min(v,a0-fill[pos]);vs[pos]+=tw[i]*amt;fill[pos]+=amt;v-=amt
  oldp=sum(w[i]*beta[i]*z[i] for i in range(k));newp=sum(w[i]*beta[i]*a0 for i in range(k));ts=sum(tw[i]*tails[i] for i in range(K))
  err=abs((oldp+ts)**2-(newp+ts)**2)+abs(sum((w[i]*beta[i]*z[i])**2 for i in range(k))-sum((a0*w[i]*beta[i])**2 for i in range(k)))+sum((tw[i]*tails[i])**2 for i in range(K))
  ge(thin+err,sum(v*v for v in vs)-a0*a0*sum(w[i]**2*beta[i] for i in range(k)))
  # Exact scale cancellation, arbitrary nonnegative use of tail energy.
  th=sum(w[i]*beta[i] for i in range(k))/(n*eps*eps);ps=sum(w[i]**2*beta[i] for i in range(k))/(n*eps*eps)
  s=[2*a0*d[i]*beta[i] for i in range(k)]
  eq(sum(s)/(A*eps**3),2*th);eq(sum(w[i]*s[i] for i in range(k))/(A*eps**3),2*ps)
  stats['source_identity_checks']+=2;stats['short_row_controls']+=1;stats['actual_thinning_scores']+=1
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
 return er,B,rows

# Integrate the real previously established n=2 positive dominated-fair
# short-primary bank through physical full matching, type-level conservation,
# source path selection, and weighted thinning. All four actual variants,
# weighted by exact independently calculated fairness mixing probabilities.
eps=F(2,66);eq(eps*eps,b['delta']);A=F(3,2);tau=F(1,40)
wt=[(rs[i]-a0)/(A*eps) for i in range(3)];ge(min(wt),0);ge(1,max(wt));ct=(1-tau/a0)**2;gt(2*ct,1)
def typ(i):return 0 if i<hc else 1 if i<hc+sc else 2
agg=dict(f=[[F(0)]*3 for _ in range(3)],en=[F(0)]*3,Q=[F(0)]*3,R=[F(0)]*3,pos=[F(0)]*3,neg=[F(0)]*3,waste=[F(0)]*3,Cfull=F(0),Cshort=F(0))
data=[]
for vi,V in enumerate(r['V']):
 for xi,v in enumerate(V['vv']):
  er,B,rows=literal(v)
  prob=(r['w'] if vi==0 else 1-r['w'])*(V['w'] if xi==0 else 1-V['w'])
  cols=[[] for i in range(T)]
  for rr,row in enumerate(rows):
   for i,z in row:cols[i].append((z,rr))
  prim={};X=[];D=[]
  for i,col in enumerate(cols):
   col.sort(reverse=True);eq(col[0][0],1);z,rr=col[1];prim.setdefault(rr,[]).append(i)
   x=z-a0;d=rs[typ(i)]-a0
   X.append(x);D.append(d)
   ge(tau,abs(x));eq(sum(v for v,k in col[2:]),d-x)
   agg['R'][typ(i)]+=prob*sum(v*v for v,k in col[2:])/T
   agg['Q'][typ(i)]+=prob*x*x/T
  for i in range(3):agg['en'][i]+=prob*b['pi'][i]*(er[i]-a0*a0)
  for rr,row in enumerate(rows):
   if rr<T:continue
   ids=prim.get(rr,[]);Y=sum(wt[typ(i)]*z for i,z in row);dg=sum((wt[typ(i)]*z)**2 for i,z in row)
   if len(ids)==n:
    yp,qs=matching([X[i] for i in ids],[D[i] for i in ids],a0)
    eq(yp,[X[i] for i in ids])
    for i,j,y in qs:
     ii,jj=ids[i],ids[j];f=2*a0*y
     agg['f'][typ(ii)][typ(jj)]+=prob*f/T
     ge(2*wt[typ(ii)]*wt[typ(jj)]*(a0+X[ii])*(a0+X[jj]),a0*ct*wt[typ(ii)]*f/(A*eps))
     stats['actual_pair_charges']+=1
    eq(sum(yp),0);agg['Cfull']+=prob*(Y*Y-dg)/T
   else:
    for i in ids:
     agg['pos'][typ(i)]+=prob*2*a0*max(X[i],0)/T
     agg['neg'][typ(i)]+=prob*2*a0*max(-X[i],0)/T
    agg['Cshort']+=prob*(Y*Y-dg)/T
  data.append((prob,rows,prim,X,D))
u0=[min(agg['R'][0],b['pi'][0]*(rs[0]-a0)**2),F(0),F(0)]
src=[u0[0]+agg['pos'][0],F(0),F(0)]
err=[agg['R'][i]-u0[i]+agg['Q'][i]+(agg['pos'][i] if i else 0) for i in range(3)]
waste=agg['neg'];dem=[p*(r['e']-a0*a0) for p in b['pi']]
eq(dem,agg['en']);gt(sum(dem),0)
ss,dd,ff=decompose(src,err,agg['f'],dem,waste)
v0=min(ss[0],u0[0]);fac= (ss[0]-v0)/agg['pos'][0] if agg['pos'][0] else F(0)
ge(1,fac);ge(fac,0);theta=psi=F(0);mu=b['pi'][0]*wt[0]*(rs[0]-a0)/(eps*eps)
mom=F(0);error=F(0);usedtail=F(0)
for prob,rows,prim,X,D in data:
 for rr in range(T,len(rows)):
  ids=prim.get(rr,[])
  if len(ids)==n:continue
  ell=n-len(ids);eq(ell,1)
  row=rows[rr];hid=[i for i in ids if typ(i)==0]
  beta={i:fac*max(X[i],0)/D[i] for i in hid}
  tail=[(i,z) for i,z in row if typ(i)==0 and i not in ids]
  wtail=sum(wt[0]*z for i,z in tail);rawtail=sum((wt[0]*z)**2 for i,z in tail)
  usedtail+=prob*wtail/(T*eps*eps)
  zold=sum(wt[0]*beta[i]*(a0+X[i]) for i in hid);znew=sum(wt[0]*beta[i]*a0 for i in hid)
  diagold=sum((wt[0]*beta[i]*(a0+X[i]))**2 for i in hid);diagnew=sum((wt[0]*beta[i]*a0)**2 for i in hid)
  theta+=prob*sum(wt[0]*beta[i] for i in hid)/(T*n*eps*eps)
  psi+=prob*sum(wt[0]**2*beta[i] for i in hid)/(T*n*eps*eps)
  errrow=abs((zold+wtail)**2-(znew+wtail)**2)+abs(diagold-diagnew)+rawtail
  error+=prob*errrow/T;mom+=prob*((znew+wtail)**2-a0*a0*sum(wt[0]**2*beta[i] for i in hid))/T
  stats['actual_thinning_scores']+=1
eq(ss[0]/(A*eps**3),v0/(A*eps**3)+2*theta)
eq(wt[0]*ss[0]/(A*eps**3),wt[0]*v0/(A*eps**3)+2*psi)
ge(mu,v0/(A*eps**3))
ge(agg['Cshort']+error,mom)
eq(n*mom/(eps*eps)>= (theta+usedtail)**2-psi,True)
ge(n*agg['Cfull']/(eps*eps),ct*sum(wt[i]*ff[i,j] for i in range(3) for j in range(3))/(A*eps**3))
ge(sum(ss),sum(dem)-sum(err))
# Exact full comparator of real globally fair bank.
pi=b['pi'];mass=[pi[i]*(1+rs[i]) for i in range(3)];marg=1+a0+b['delta'];energy=1+r['e']
ineq=sum(mass[i]*wt[i] for i in range(3))**2/marg-energy*sum(pi[i]*wt[i] for i in range(3))**2
ge(ineq,agg['Cfull']+agg['Cshort'])
stats['true_fair_banks']+=1

stats.update(mixed_actual_full_charges=0,mixed_actual_short_scores=0,mixed_slot_cauchy=0,random_mixed_rows=0,mixed_PSD=0,third_polynomial=0,true_lower_expansion=0)
# Independent mixed local controls: actual distinct-cell pair weights, correct
# one-ordered-direction factor, and short mixed score moment with beta diagonal.
for n in range(2,30):
 a0=F(1,n);A=F(2);eps=F(1,100*n*n);tau=F(1,20*n);ct=(1-tau/a0)**2
 for _ in range(80):
  w=[F(rng.randrange(17),16) for i in range(n)]
  d=[A*eps*a for a in w];donor=rng.randrange(n);x=[d[i]*F(rng.randrange(17),16) if i!=donor else F(0) for i in range(n)]
  x[donor]=-sum(x)
  if -x[donor]>tau:continue
  yy,qs=matching(x,d,a0);z=[a0+v for v in x]
  for i,j,y in qs:
   f=2*a0*y
   ge(z[i]*z[j]*(w[i]**2*w[j]+w[j]**2*w[i]),a0*ct*w[i]**2*f/(2*A*eps))
  stats['random_mixed_rows']+=1
  ell=rng.randint(1,n);k=n-ell
  b0=[F(rng.randrange(17),16) for i in range(k)];rho=[F(rng.randrange(5),20) for i in range(4)]
  s1=sum(w[i]*b0[i] for i in range(k))+sum(w[i%n]*rho[i] for i in range(4))
  s2=sum(w[i]**2*b0[i] for i in range(k))+sum(w[i%n]**2*rho[i] for i in range(4))
  ge(n*s2,s1*s1);ge(s2*s1,s1**3/n)
  stats['mixed_slot_cauchy']+=1
  # true mixed same-cell diagonal after beta thinning uses beta^2.
  diag2=sum(w[i]**3*b0[i]**2 for i in range(k));diag1=sum(w[i]**3*b0[i] for i in range(k));ge(diag1,diag2)
  f=[2*a0*d[i]*b0[i] for i in range(k)]
  eq(sum(w[i]**2*f[i] for i in range(k))/(2*A*eps**3),sum(w[i]**3*b0[i] for i in range(k))/(n*eps**2))

n=b['n'];a0=b['a0'];eps=F(2,66);A=F(3,2);tau=F(1,40);ct=(1-tau/a0)**2
# True positive fair bank from earlier local verification: verify mixed
# comparator in actual four physical arrays, path charge, and both score products.
mixed_full=mixed_short=full_rhs=short_mom=short_error=F(0)
mu2=F(0);psi3=F(0);slot_1=F(0);slot_2=F(0);slot_12=F(0);slot_count=F(0);slot_cube=F(0)
for prob,rows,prim,X,D in data:
 for rr,row in enumerate(rows):
  score1=sum(wt[typ(i)]*z for i,z in row);score2=sum(wt[typ(i)]**2*z for i,z in row)
  diag=sum(wt[typ(i)]**3*z*z for i,z in row);cross=score1*score2-diag;ge(cross,0)
  if rr<T:eq(cross,0);continue
  ids=prim.get(rr,[])
  if len(ids)==n:
   mixed_full+=prob*cross/T
   yp,qs=matching([X[i] for i in ids],[D[i] for i in ids],a0)
   for i,j,y in qs:
    ii,jj=ids[i],ids[j];f=2*a0*y
    ge((a0+X[ii])*(a0+X[jj])*(wt[typ(ii)]**2*wt[typ(jj)]+wt[typ(jj)]**2*wt[typ(ii)]),a0*ct*wt[typ(ii)]**2*f/(2*A*eps))
    stats['mixed_actual_full_charges']+=1
    full_rhs+=prob*a0*ct*wt[typ(ii)]**2*f/(2*A*eps*T)
  else:
   mixed_short+=prob*cross/T;eq(n-len(ids),1)
   hid=[i for i in ids if typ(i)==0]
   beta={i:fac*max(X[i],0)/D[i] for i in hid}
   tail=[(i,z) for i,z in row if typ(i)==0 and i not in ids]
   tail1=sum(wt[0]*z for i,z in tail);tail2=sum(wt[0]**2*z for i,z in tail);raw=sum(wt[0]**3*z*z for i,z in tail)
   old1=sum(wt[0]*beta[i]*(a0+X[i]) for i in hid)+tail1
   old2=sum(wt[0]**2*beta[i]*(a0+X[i]) for i in hid)+tail2
   new1=sum(wt[0]*beta[i]*a0 for i in hid)+tail1
   new2=sum(wt[0]**2*beta[i]*a0 for i in hid)+tail2
   od=sum(wt[0]**3*beta[i]**2*(a0+X[i])**2 for i in hid)
   nd=sum(wt[0]**3*beta[i]**2*a0*a0 for i in hid)
   ge(cross,old1*old2-od-raw)
   err=abs(old1*old2-new1*new2)+abs(od-nd)+raw
   short_error+=prob*err/T
   short_mom+=prob*(new1*new2-a0*a0*sum(wt[0]**3*beta[i] for i in hid))/T
   psi3+=prob*sum(wt[0]**3*beta[i] for i in hid)/(T*n*eps**2)
   X1=new1/a0;X2=new2/a0;ge(n*X2,X1**2);ge(X2*X1,X1**3/n)
   slot_count+=prob/T;slot_1+=prob*X1/T;slot_2+=prob*X2/T;slot_12+=prob*X1*X2/T;slot_cube+=prob*X1**3/T
   stats['mixed_actual_short_scores']+=1;stats['mixed_slot_cauchy']+=1
ge(mixed_full,full_rhs)
ge(mixed_short+short_error,short_mom)
eq(n*short_mom/(eps**2),n*a0*a0*slot_12/(eps**2)-psi3)
eq(slot_count,n*eps**2)
ge(slot_cube*slot_count**2,slot_1**3)
ge(slot_12,slot_cube/n)
s2=sum(wt[i]**2*ss[i] for i in range(3))/(A*eps**3)
eq(s2,wt[0]**2*v0/(A*eps**3)+2*psi3)
ge(n*mixed_full/eps**2,ct*sum(wt[i]**2*ff[i,j] for i in range(3) for j in range(3))/(2*A*eps**3))
# true PSD cross comparator (not a replacement second independent budget).
u=[x*x for x in wt];w=wt;C=r['C']
def form(a,b):return sum(a[i]*C[i][j]*b[j] for i in range(3) for j in range(3))
Fuu,Fww,Fuw=form(u,u),form(w,w),form(u,w)
ge(Fuu,0);ge(Fww,0);ge(Fuu*Fww,Fuw*Fuw)
for a,b0 in [(u,w),(w,w),(u,u)]:
 rhs=sum(mass[i]*a[i] for i in range(3))*sum(mass[i]*b0[i] for i in range(3))/marg-energy*sum(pi[i]*a[i] for i in range(3))*sum(pi[i]*b0[i] for i in range(3))
 gram=sum(a[i]*r['B'][i][j]*b0[j] for i in range(3) for j in range(3))
 diag=energy*sum(pi[i]*a[i]*b0[i] for i in range(3))
 eq(rhs-(gram-diag),form(a,b0))
 if a==u and b0==w:eq(gram-diag,mixed_full+mixed_short)
 stats['mixed_PSD']+=1
h=v0/(A*eps**3);nu=wt[0]*h;ge(nu,h*h)
# Asymptotic third-order polynomial maximization and exact actual lower squeeze.
for uu in (F(i,64) for i in range(257)):
 Z=F(3,8)-uu*uu/2;M=-F(3,2)-uu
 ge(F(5,2),2*Z-M);eq(F(5,2)-(2*Z-M),(uu-F(1,2))**2)
 stats['third_polynomial']+=1
for n0 in range(2,600):
 jj=n0-1;S2=F(jj,n0);B0=F(n0,n0+1);D0=1-B0
 A0=B0*(B0+2*jj);G0=A0+jj*(jj-1);tstar=1-2*D0*G0/A0
 pp=A0/(2*S2*(1+tstar)*D0);w2=B0*B0/(pp*S2);vv2=w2*(B0+2*jj)**2
 T0=F(n0+2,n0*n0*(n0+1)**2);U0=F(2*n0,n0+1)
 lo0=U0*(1-T0);hi0=U0;ge(vv2,lo0*lo0);ge(hi0*hi0,vv2)
 target=2-F(2,n0)+F(2,n0*n0)
 eq(target-hi0,F(2,n0*n0*(n0+1)))
 ge(F(8,n0**3),target-lo0)
 # actual S expansion, exact rational enclosure using squared comparisons.
 t=F(1,n0);sh=1-t/2-t*t/8;sl=sh-t**3
 ge(sh*sh,1-t);ge(1-t,sl*sl);ge(sl,0)
 # product gives bounded O(n^-3) residual from actual 11/4 coefficient.
 coefflo=lo0*sl;coeffhi=hi0*sh;targetu=2-F(3,n0)+F(11,4*n0*n0)
 ge(F(20,n0**3),abs(targetu-coefflo));ge(F(20,n0**3),abs(targetu-coeffhi))
 stats['true_lower_expansion']+=1
print(json.dumps(dict(stats=stats,checks=checks),sort_keys=True))
