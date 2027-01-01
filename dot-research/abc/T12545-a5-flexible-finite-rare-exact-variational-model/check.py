from fractions import Fraction as F
from itertools import product
import json
checks=0
def eq(a,b):global checks;checks+=1;assert a==b,(a,b)
def ge(a,b):global checks;checks+=1;assert a>=b,(a,b)
def gt(a,b):global checks;checks+=1;assert a>b,(a,b)
def det(M):
 if len(M)==1:return M[0][0]
 return sum((-1)**j*M[0][j]*det([row[:j]+row[j+1:] for row in M[1:]]) for j in range(len(M)))
def pd(M):return all(det([r[:i] for r in M[:i]])>0 for i in range(1,len(M)+1))
def E(a):
 i=a.numerator//a.denominator;b=a-i
 return i+(b**3*E(1/b) if b else 0)
def mix(mats,p):
 return [[sum(p[k]*mats[k][i][j] for k in range(len(p))) for j in range(len(mats[0]))] for i in range(len(mats[0]))]
stats=dict(models=0,variant_arrays=0,actual_rows=0,actual_cols=0,actual_short_rows=0,short_patterns=0,own_tail_collisions_repaired=0,full_PSD=0,score_controls=0,source_transfers=0,model_PD=0,density_checks=0,short_cross_controls=0)
def model(n,Ps,hs,patterns,bs,xs,us,qs):
 a0=F(1,n);C0=a0*(1-a0);r=len(Ps);ms=[Ps[i]*hs[i] for i in range(r)];D=1-sum(ms)
 gt(D,0);eq(sum(s*l for s,l,j,y in patterns),n)
 for i in range(r):eq(sum(s*y[i] for s,l,j,y in patterns),ms[i])
 sh=[[F(0)]*r for _ in range(r)]
 for s,l,j,y in patterns:
  gt(s,0);ge(n-l,sum(j));gt(F(l,n),sum(y));gt(min(y),0)
  for i in range(r):
   for k in range(r):sh[i][k]+=s*((a0*j[i]+y[i])*(a0*j[k]+y[k])-a0*a0*j[i]*(i==k))
 for i in range(r):
  gt(us[i],0);gt(Ps[i]*hs[i]**2,us[i]);cap=2*a0*hs[i]*sum(s*j[i] for s,l,j,y in patterns)
  if cap:gt(cap,qs[i]);ge(qs[i],0)
  else:eq(qs[i],0)
  for j in range(r):
   eq(bs[i][j],bs[j][i]);eq(xs[i][j],-xs[j][i])
   if bs[i][j]:gt(2*a0*bs[i][j]*hs[i],xs[i][j]);gt(xs[i][j],-2*a0*bs[i][j]*hs[j])
 L=[C0*D*P for P in Ps];gs=[us[i]+qs[i]+sum(xs[i]) for i in range(r)]
 gt(min(gs),0)
 for i in range(r):gt(2*n*L[i],gs[i])
 Q=[[C0*D*D]+[F(0)]*r]+[[F(0)]+[C0*Ps[i]*Ps[j]-a0*a0*bs[i][j]-sh[i][j] for j in range(r)] for i in range(r)]
 assert pd(Q);stats['model_PD']+=1
 # independent exact Schur interior regularization identity.
 rho=F(7,9);P2=[p/rho for p in Ps]
 Q2=[[F(0)]*r for i in range(r)];old=[[Q[i+1][j+1]/(C0*Ps[i]*Ps[j]) for j in range(r)]for i in range(r)]
 for i in range(r):
  for j in range(r):
   beta=a0*a0*bs[i][j]/(C0*Ps[i]*Ps[j])
   bnew=rho*rho*beta+(1-rho*rho)*(i!=j)
   K=sh[i][j]/(C0*P2[i]*P2[j])
   eq(1-bnew-K,rho*rho*old[i][j]+(1-rho*rho)*(i==j));stats['density_checks']+=1
 # y interior mix preserves each type mass and strict slack.
 for i in range(r):eq(sum(s*(F(7,8)*y[i]+F(1,8)*ms[i]*F(l,n)) for s,l,j,y in patterns),ms[i])
 return dict(n=n,Ps=Ps,hs=hs,patterns=patterns,bs=bs,xs=xs,us=us,qs=qs,D=D,a0=a0,C0=C0,L=L,gs=gs,Q=Q,sh=sh,r=r)
# Physical two-rare, two genuinely different short patterns; one has two rare
# same-row primaries and both rare tails, another two missing slots.
p=[F(2),F(2)];h=[F(1,8),F(1,8)]
patterns=[(F(1),1,[1,1],[F(1,12),F(1,12)]),(F(1),2,[1,0],[F(1,6),F(1,6)])]
m=model(3,p,h,patterns,[[0,F(4)],[F(4),0]],[[0,F(1,24)],[-F(1,24),0]],[F(1,64),F(1,64)],[F(1,12),F(1,24)])
# Additional independent all-n model moment/PSD controls with tail-only and multi-slot rows.
for n in range(4,18):
 r=3;Ps=[F(10),F(12),F(14)];hs=[F(1,5)/p for p in Ps]
 a=F(1,n);pats=[(F(1),1,[1,1,n-3],[F(1,5)*a]*3),(F(1),2,[1,0,0],[F(2,5)*a]*3),(F(n-3,n),n,[0,0,0],[F(1,5)]*3)]
 bs=[[F(0) if i==j else F(n-1)*Ps[i]*Ps[j]/2 for j in range(r)] for i in range(r)]
 xs=[[F(0) for j in range(r)] for i in range(r)]
 for i,j in [(0,1),(1,2),(2,0)]:xs[i][j]=F(1,10000);xs[j][i]=-F(1,10000)
 us=[Ps[i]*hs[i]*hs[i]/2 for i in range(r)];qs=[a*hs[i]*sum(s*j[i] for s,l,j,y in pats) for i in range(r)]
 model(n,Ps,hs,pats,bs,xs,us,qs)
 stats['models']+=1

def arrays(m,k,variant,xi,compressed=False):
 n,r,a0=m['n'],m['r'],m['a0'];D=m['D'];Ps=m['Ps'];hs=m['hs'];pats=m['patterns'];bs=m['bs'];xs=m['xs'];gs=m['gs'];qs=m['qs'];us=m['us'];c=2*(1-a0)
 T=6*k*k;s=F(1,12);pi=[P/k for P in Ps]+[s,1-s-sum(P/k for P in Ps)]
 ids=[];off=0
 for p in pi:
  gt(p,0);eq((p*T).denominator,1);cnt=int(p*T);ids.append(list(range(off,off+cnt)));off+=cnt
 eq(off,T)
 typ=[i for i,ls in enumerate(ids) for _ in ls]
 dO=F(4,k**3);dS=(D/k**2-pi[-1]*dO)/s;ds=[h/k for h in hs]+[dS,dO]
 gt(dS,0)
 pos=[0]*(r+2);prim={};rows=[];short_by_pat=[];exception=[[] for _ in range(r)]
 def pop(i,num=1):
  ret=ids[i][pos[i]:pos[i]+num];eq(len(ret),num);pos[i]+=num;return ret
 def add(cells):
  rr=len(rows);row={}
  for i,z in cells:
   gt(z,0);ge(a0+ds[typ[i]],z);eq(i in prim,False);prim[i]=(rr,z);row[i]=z
  rows.append(row);return rr
 for a,(cnt,ell,j,y) in enumerate(pats):
  eq((cnt*T/k**2).denominator,1);rrs=[]
  for _ in range(int(cnt*T/k**2)):
   cells=[]
   for i in range(r):
    cap=sum(s0*j0[i] for s0,l0,j0,y0 in pats)
    al=qs[i]/(2*a0*cap) if cap else F(0)
    for c0 in pop(i,j[i]):cells.append((c0,a0+al/k));exception[i].append(c0)
   cells.extend((c0,a0) for c0 in pop(r+1,n-ell-sum(j)))
   rr=add(cells);rrs.append(rr)
  short_by_pat.append(rrs)
 for i in range(r):
  for j in range(i+1,r):
   if not bs[i][j]:continue
   h=xs[i][j]/(2*a0*bs[i][j]*k)
   eq((bs[i][j]*T/k**2).denominator,1)
   for _ in range(int(bs[i][j]*T/k**2)):
    ii=pop(i)[0];jj=pop(j)[0];exception[i].append(ii);exception[j].append(jj)
    rr=add([(ii,a0+h),(jj,a0-h)]+[(c0,a0) for c0 in pop(r+1,n-2)]);eq(sum(rows[rr].values()),1)
    stats['source_transfers']+=1
 for i in range(r):
  remain=len(ids[i])-pos[i]
  f=F(n-1)*s*m['L'][i]/(m['C0']*D*Ps[i]);eq((f*remain).denominator,1)
  d=gs[i]/(2*a0*f*Ps[i]*k*k);gt(dS,d)
  for a in range(remain):
   c0=pop(i)[0]
   if a<int(f*remain):cells=[(c0,a0-d),(pop(r)[0],a0+d)]+[(z,a0) for z in pop(r+1,n-2)]
   else:cells=[(c0,a0)]+[(z,a0) for z in pop(r+1,n-1)]
   rr=add(cells);eq(sum(rows[rr].values()),1)
 x=xi/k**3
 while pos[r]<len(ids[r]):
  rr=add([(pop(r)[0],a0-(n-1)*x)]+[(z,a0+x) for z in pop(r+1,n-1)]);eq(sum(rows[rr].values()),1)
 while pos[r+1]<len(ids[r+1]):
  rr=add([(z,a0) for z in pop(r+1,n)]);eq(sum(rows[rr].values()),1)
 eq(len(prim),T);eq(F(len(rows),T),a0+F(1,k*k))
 short=[rr for rr0 in short_by_pat for rr in rr0];shortset=set(short)
 W=[a0+ds[typ[c]]-prim[c][1] for c in range(T)];ge(min(W),0)
 w2=[F(0)]*T
 for i in range(r):
  R=variant[i]
  for p0 in range(R):
   passrows=[];dem=[]
   for a,rrs in enumerate(short_by_pat):
    eq(len(rrs)%R,0)
    sub=rrs[p0*len(rrs)//R:(p0+1)*len(rrs)//R]
    passrows+=sub;dem += [F(R*k)*pats[a][3][i]/hs[i]]*len(sub)
   eq(sum(dem),len(ids[i]))
   count=[v.numerator//v.denominator for v in dem];left=len(ids[i])-sum(count)
   for rr0 in sorted(range(len(dem)),key=lambda z:dem[z]-count[z],reverse=True)[:left]:count[rr0]+=1
   eq(sum(count),len(ids[i]));groups=[[] for rr in passrows];rrmap={rr:j for j,rr in enumerate(passrows)}
   done=set()
   # Exercise actual own-primary collision repair intentionally.
   for c0 in exception[i]:
    if prim[c0][0] in rrmap:
     z=rrmap[prim[c0][0]];groups[z].append(c0);done.add(c0)
   es=set(exception[i]);cnt=0
   for c0 in exception[i]:
    if c0 in done:continue
    while len(groups[cnt%len(groups)])>=count[cnt%len(groups)]:cnt+=1
    groups[cnt%len(groups)].append(c0);cnt+=1
   ordinary=[c0 for c0 in ids[i] if c0 not in es];ind=0
   for a,g in enumerate(groups):
    z=count[a]-len(g);ge(z,0);g.extend(ordinary[ind:ind+z]);ind+=z
   eq(ind,len(ordinary))
   # Simultaneous swap with next group's distinct ordinary full-primary slots.
   swaps=[];used=set()
   for a,g in enumerate(groups):
    for j,c0 in enumerate(g):
     if prim[c0][0]==passrows[a]:
      b0=(a+1)%len(groups)
      z=next(z for z,c1 in enumerate(groups[b0]) if c1 not in es and (b0,z) not in used)
      used.add((b0,z));swaps.append((a,j,b0,z));stats['own_tail_collisions_repaired']+=1
   for a,j,b0,z in swaps:groups[a][j],groups[b0][z]=groups[b0][z],groups[a][j]
   eq(set(c0 for g in groups for c0 in g),set(ids[i]))
   for a,g in enumerate(groups):
    eq(len(g),count[a]);eq(len(g),len(set(g)));rr=passrows[a]
    for c0 in g:
     eq(prim[c0][0]==rr,False);eq(c0 in rows[rr],False)
     if W[c0]:rows[rr][c0]=W[c0]/R
     w2[c0]+=(W[c0]/R)**2
   for rr in passrows:
    # Strict positive row capacity after rare tails, actual counts.
    gt(1,sum(rows[rr].values()))
 # Short ordinary columns' leftover cyclically; none in this main model.
 for a,rr in enumerate(short):
  rr1=short[(a+1)%len(short)]
  for c0 in [c0 for c0 in rows[rr] if typ[c0]==r+1 and prim[c0][0]==rr]:
   eq(c0 in rows[rr1],False)
   if W[c0]:rows[rr1][c0]=W[c0];w2[c0]+=W[c0]**2
 left=[c0 for c0 in range(T) if typ[c0]>=r and prim[c0][0] not in shortset]
 cap=[1-sum(rows[rr].values()) for rr in short];gt(min(cap),0);tot=sum(cap);eq(tot,sum(W[c0] for c0 in left))
 if not compressed:
  for rr,b in zip(short,cap):
   for c0 in left:
    if W[c0]:
     eq(c0 in rows[rr],False);z=W[c0]*b/tot;rows[rr][c0]=z;w2[c0]+=z*z
 rcaps={rr:b for rr,b in zip(short,cap)} if compressed else {}
 if compressed:
  lowmass=[sum(W[c0] for c0 in left if typ[c0]==i) for i in range(r+2)]
  factor=sum(b*b for b in cap)/(tot*tot)
  for c0 in left:w2[c0]+=W[c0]*W[c0]*factor
 # Literal physical margins, row sums, and type Gram.
 mass=[F(0)]*T;en=[F(0)]*T;Bm=[[pi[i] if i==j else F(0) for j in range(r+2)]for i in range(r+2)]
 for rr,row in enumerate(rows):
  b=rcaps.get(rr,F(0));eq(sum(row.values())+b,1);Y=[F(0)]*(r+2)
  for c0,z in row.items():gt(z,0);mass[c0]+=z;en[c0]+=z*z;Y[typ[c0]]+=z
  if compressed and b:
   for i in range(r+2):Y[i]+=b*lowmass[i]/tot
  for i in range(r+2):
   for j in range(r+2):Bm[i][j]+=Y[i]*Y[j]/T
 if compressed:
  for c0 in left:mass[c0]+=W[c0];en[c0]+=W[c0]**2*factor
 for c0 in range(T):eq(mass[c0],a0+ds[typ[c0]]);eq(en[c0],prim[c0][1]**2+w2[c0])
 ee=[sum(en[c0] for c0 in ls)/len(ls) for ls in ids]
 for i in range(r):
  # raw high tail energy per type equals actual split of each whole leftover.
  eq(sum(w2[c0] for c0 in ids[i]),sum(W[c0]**2/variant[i] for c0 in ids[i]))
 # physical short interaction includes real same-type primary/tail products.
 for a,rrs in enumerate(short_by_pat):
  j=pats[a][2]
  for rr in rrs:
   Y=[sum(z for c0,z in rows[rr].items() if typ[c0]==i) for i in range(r)]
   for i in range(r):
    same=[z for c0,z in rows[rr].items() if typ[c0]==i]
    cro=Y[i]**2-sum(z*z for z in same);ge(cro,0)
    if j[i] and len(same)>j[i]:gt(cro,0);stats['short_cross_controls']+=1
 if compressed:
  stats['compressed_arrays']=stats.get('compressed_arrays',0)+1;stats['compressed_rows']=stats.get('compressed_rows',0)+len(rows)+T;stats['compressed_cols']=stats.get('compressed_cols',0)+T
 else:
  stats['variant_arrays']+=1;stats['actual_rows']+=len(rows)+T;stats['actual_cols']+=T;stats['actual_short_rows']+=len(short);stats['short_patterns']+=len(short_by_pat)
 return ee,Bm,pi,ds

def fair(m,k,compressed=False):
 n,a0=m['n'],m['a0'];r=m['r'];G=sum(m['gs']);c=2*(1-a0);s=F(1,12)
 mid=(G/s-G)/c
 conf=list(product((1,3),repeat=r));Vs=[]
 for v in conf:
  a,b=[arrays(m,k,v,x,compressed) for x in (mid-1,mid+1)]
  dl=a[0][-2]-a[0][-1];dr=b[0][-2]-b[0][-1]
  if not dl>0>dr:return None
  wt=-dr/(dl-dr);e=[wt*a[0][i]+(1-wt)*b[0][i] for i in range(r+2)]
  eq(e[-1],e[-2]);Bm=mix([a[1],b[1]],[wt,1-wt]);Vs.append((e,Bm,a[2],a[3]))
 lo=min(V[0][-1] for V in Vs);hi=max(V[0][-1] for V in Vs)
 # rare raw energy depends only on own split.
 endpoints=[]
 for i in range(r):
  e1={Vs[z][0][i] for z,c0 in enumerate(conf) if c0[i]==1};e3={Vs[z][0][i] for z,c0 in enumerate(conf) if c0[i]==3}
  eq(len(e1),1);eq(len(e3),1);a,b=e1.pop(),e3.pop()
  if not a>hi>=lo>b:return None
  endpoints.append((a,b))
 mixs=[]
 for target in (lo,hi):
  prob=[(target-b)/(a-b) for a,b in endpoints];ps=[]
  for c0 in conf:
   z=F(1)
   for i in range(r):z*=prob[i] if c0[i]==1 else 1-prob[i]
   ps.append(z)
  eq(sum(ps),1);es=[sum(ps[j]*Vs[j][0][i] for j in range(len(Vs))) for i in range(r+2)]
  for i in range(r):eq(es[i],target)
  eq(es[-1],es[-2]);mixs.append((es,mix([v[1] for v in Vs],ps)))
 diff=mixs[0][0][-1]-lo;diff2=mixs[1][0][-1]-hi;ge(diff,0);ge(0,diff2)
 wt=-diff2/(diff-diff2) if diff-diff2 else F(1)
 es=[wt*mixs[0][0][i]+(1-wt)*mixs[1][0][i] for i in range(r+2)];eq(len(set(es)),1)
 e=es[0];B=mix([z[1] for z in mixs],[wt,1-wt]);pi,ds=Vs[0][2],Vs[0][3]
 mass=[pi[i]*(1+a0+ds[i]) for i in range(r+2)];mu=1+a0+F(1,k*k);eq(sum(mass),mu)
 Fmat=[[mass[i]*mass[j]/mu+(1+e)*(pi[i]*(i==j)-pi[i]*pi[j])-B[i][j] for j in range(r+2)] for i in range(r+2)]
 for row in Fmat:eq(sum(row),0)
 if not pd([row[:-1] for row in Fmat[:-1]]):return None
 for w in ([1,0,0,0],[1,2,3,4],[-3,4,1,-9],[0,1,0,0],[0,0,1,0],[0,0,0,1]):
  ge(sum(w[i]*w[j]*Fmat[i][j] for i in range(r+2) for j in range(r+2)),0);stats['score_controls']+=1
 stats['full_PSD']+=1;stats['models']+=1
 return e

# Exact literal real fair bank; multiples of 6 maintain physical counts
# and split pass divisibility. Set up even at smallest feasible k.
literal=fair(m,24);assert literal is not None;gt(literal,m['a0']**2)
out=None
for k in (72,96,120):
 out=fair(m,k,True)
 if out is not None and out>E(m['a0']+F(1,k*k)):break
assert out is not None
gt(out,E(m['a0']+F(1,k*k)))
print(json.dumps(dict(stats=stats,checks=checks,literal_k=24,literal_scaled_gain=str((literal-m['a0']**2)*24**3),compressed_k=k,gain=str(out-m['a0']**2),scaled_gain=str((out-m['a0']**2)*k**3)),sort_keys=True))
