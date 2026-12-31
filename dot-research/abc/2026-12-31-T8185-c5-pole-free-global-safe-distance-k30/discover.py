import sys,itertools,collections,json
from functools import lru_cache
from pathlib import Path
sys.path.insert(0,sys.argv[1] if len(sys.argv)>1 else str(Path(__file__).parent/'polar'))
from core import det,dot,mask
from codim import truth_witnesses
C=itertools.combinations
from pathlib import Path
D=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).parent/'polar';P=json.load(open(D/'banks.json'))[0]['P'];n=len(P);A=[[1,*p,dot(p,p)]for p in P];J5=list(C(range(n),5));IDs={J:i for i,J in enumerate(J5)};ds=[det([A[i]for i in J])for J in J5];assert all(ds)
tr,_,_=truth_witnesses(P);holes=[mask(F)for F in C(range(n),5)if not any(tr[mask(T)]for T in C(F,3))]
alltarget=sorted({mask(T)for f in holes for T in C([i for i in range(n)if f>>i&1],3)})
E={t:frozenset() for t in alltarget};ED=[];D={}
for J in C(range(n),6):
 ids=[IDs[J[:i]+J[i+1:]]for i in range(6)];v=[(-1)**i*ds[j]for i,j in enumerate(ids)];S=mask(i for i,x in zip(J,v)if x>0);U=mask(J)^S;ed=frozenset(ids);k=len(ED);ED.append(ed)
 for H,B in ((S,U),(U,S)):
  if H.bit_count()>3:continue
  for t in alltarget:
   if t&H==H and not t&B:E[t]=E[t]|{k}
Cv={t:mask(i for i,f in enumerate(holes)if f&t==t)for t in alltarget};opts=[[t for t in alltarget if Cv[t]>>i&1]for i in range(len(holes))];full=(1<<len(holes))-1
@lru_cache(maxsize=20000)
def pack(F):
 es=sorted(F);deg=collections.Counter(j for e in es for j in ED[e]);best=[]
 for order in [es,es[::-1],sorted(es,key=lambda e:(sum(deg[j]for j in ED[e]),e)),sorted(es,key=lambda e:(max(deg[j]for j in ED[e]),sum(deg[j]for j in ED[e]),e))]:
  p=[];U=set()
  for e in order:
   if not U.intersection(ED[e]):p.append(e);U.update(ED[e])
  if len(p)>len(best):best=p
 return tuple(best)


import numpy as np, time, gzip,base64,hashlib
J6=np.asarray(list(C(range(n),6)),dtype=np.int64);base=np.array([x>0 for x in ds],dtype=bool);ids=np.full(1<<n,-1,dtype=np.int16)
for i,I in enumerate(J5):ids[mask(I)]=i
gp=[];tags=[]
for B in C(range(n),3):
 z=mask(B)
 for a,b,c,d in C([i for i in range(n)if i not in B],4):
  gp.append([ids[z|(1<<a)|(1<<b)],ids[z|(1<<c)|(1<<d)],ids[z|(1<<a)|(1<<c)],ids[z|(1<<b)|(1<<d)],ids[z|(1<<a)|(1<<d)],ids[z|(1<<b)|(1<<c)]])
  tags.append((*B,a,b,c,d))
gp=np.asarray(gp,dtype=np.int16);gb=base[gp];bs=np.column_stack((gb[:,0]==gb[:,1],gb[:,2]!=gb[:,3],gb[:,4]==gb[:,5]));assert not np.any((bs[:,0]==bs[:,1])&(bs[:,1]==bs[:,2]))
order=np.argsort(gp.ravel(),kind='stable');cia=order//6;sz=np.bincount(gp.ravel(),minlength=len(J5));ends=np.r_[0,np.cumsum(sz)];adj=[cia[ends[i]:ends[i+1]]for i in range(len(J5))]
circ=np.empty((len(J6),6),dtype=np.int16)
for i,J in enumerate(J6):
 m=mask(J)
 for h,j in enumerate(J):circ[i,h]=ids[m^(1<<int(j))]
cs=base[circ]^((np.arange(6)%2)==1)[None,:]
TT=sorted(mask(T)for T in C(range(n),3));TI={t:i for i,t in enumerate(TT)}
tpat=np.array([(((t>>J6)&1)*(1<<np.arange(6))).sum(1)for t in TT],dtype=np.uint8)
F5=[mask(F)for F in C(range(n),5)];Ftri=np.array([[TI[mask(T)]for T in C([i for i in range(n)if f>>i&1],3)]for f in F5],dtype=np.int16)
def holes_at(z):
 pat=(z*(1<<np.arange(6))).sum(1).astype(np.uint8)
 B=(tpat==pat[None,:])|((tpat^63)==pat[None,:]);bad=B.any(1)
 return B,np.flatnonzero(bad[Ftri].all(1))
def tag(q):
 t,i=q;return [0,i]if t=='c'else [2,i]if t=='x'else [1,*tags[i]]
class Done(Exception):pass
def solve(K):
 tnodes=[];dnodes=[];nleaves=0
 def dynamic(Q):
  nonlocal nleaves
  nleaves+=1;memo={}
  def search(D,QQ):
   ctx=(D,QQ)
   if ctx in memo:return memo[ctx]
   root=len(dnodes);memo[ctx]=root;bits=np.array([((t>>J6)&1).astype(bool)for t in QQ]);rec={'D':sorted(D)};dnodes.append(rec);rem=K-len(D);assert rem>=0
   vv=np.zeros(len(J5),dtype=bool);vv[list(D)]=True
   z=cs^vv[circ];m=(z[None,:,:]==bits).sum(2);badc=np.flatnonzero(np.any((m==0)|(m==6),axis=0))
   rr=np.unique(np.concatenate([adj[i]for i in D]))if D else np.empty(0,dtype=np.int32);f=vv[gp[rr]].reshape(-1,3,2).sum(2)%2;u=bs[rr]^(f==1);badg=rr[(u[:,0]==u[:,1])&(u[:,1]==u[:,2])]
   dd={};counts=z.sum(1);badx=np.flatnonzero((counts<2)|(counts>4))
   for t,bad,mat in (('c',badc,circ),('g',badg,gp),('x',badx,circ)):
    for i in bad:
     U=tuple(sorted(int(j)for j in mat[i]if int(j)not in D))
     if not U:rec['permanent']=tag((t,int(i)));return root
     dd.setdefault(U,(t,int(i)))
   # Optional all-new-hole blocking certificate before the selected-Q defects
   # have been eliminated. Restrict expensive attempt to small residual budget.
   if not dd:
    BH,HH=holes_at(z);cache={}
    def cannot(ti):
     if ti in cache:return cache[ti]
     ee=np.flatnonzero(BH[ti]);sup=[]
     for e in ee:
      U=ED[int(e)]-D
      if not U:qc={'permanent':int(e)};cache[ti]=qc;return qc
      sup.append((U,int(e)))
     ddg=collections.Counter(j for U,e in sup for j in U)
     qc=None
     for row in [sorted(sup,key=lambda x:(len(x[0]),sum(ddg[j]for j in x[0]),x[1])),sup,sup[::-1]]:
      U=set();pp=[]
      for V,e in row:
       if not U.intersection(V):U.update(V);pp.append(e)
       if len(pp)>rem:qc={'pack':pp};break
      if qc:break
     cache[ti]=qc;return qc
    for h in HH:
     w=[];ok=True
     for ti in sorted(map(int,Ftri[h]),key=lambda ti:len(np.flatnonzero(BH[ti]))):
      q=cannot(ti)
      if q is None:ok=False;break
      w.append([TT[ti],q])
     if ok:rec['safe_prune']=int(F5[h]);rec['safe_blocks']=w;return root
   if not dd:
    # No chosen-target or GP/convex extremality defect, but a no-safe-five
    # endpoint must also repair EVERY new hole of this current sign vector.
    ob={}
    for j,row in enumerate(J6):
     J=tuple(map(int,row));L=mask(J);H=mask(J[i]for i in range(6)if z[j,i])
     for h,l in ((H,L^H),(L^H,H)):
      c=h.bit_count()
      if c>3:continue
      for V in C(sorted(set(range(n))-set(J)),3-c):ob.setdefault(h|mask(V),j)
    sv=None
    for F in C(range(n),5):
     T0=tuple(mask(T)for T in C(F,3))
     if all(t in ob for t in T0):sv=(F,T0);break
    if sv is None:raise Done((QQ,sorted(D),nleaves,len(tnodes),len(dnodes),'abstract no-safe-five'))
    F,T0=sv;assert not set(T0)&set(QQ)
    rec['safe']=mask(F);rec['witnesses']=[[t,ob[t]]for t in T0];rec['targets']=[]
    for t in T0:rec['targets'].append([t,search(D,QQ+(t,))])
    return root
   if rem==0:rec['pack']=[tag(next(iter(dd.values())))];return root
   es=list(dd);deg=collections.Counter(j for e in es for j in e);pk=[]
   for order in [sorted(es,key=lambda e:(len(e),sum(deg[j]for j in e),e)),sorted(es,key=lambda e:(len(e),max(deg[j]for j in e),e)),sorted(es),sorted(es,reverse=True)]:
    U=set();p=[]
    for e in order:
     if not U.intersection(e):U.update(e);p.append(e)
     if len(p)>rem:rec['pack']=[tag(dd[x])for x in p];return root
    if len(p)>len(pk):pk=p
   if len(pk)==rem:
    U=set(j for e in pk for j in e);es2=[(tuple(j for j in e if j in U),e)for e in es];rec['tight']=[tag(dd[x])for x in pk]
    for u,e in es2:
     if not u:rec['blocked']=tag(dd[e]);return root
   else:es2=[(e,e)for e in es]
   w,e=min(es2,key=lambda p:(len(p[0]),sum(deg[j]for j in p[0]),p[0]));rec['obligation']=tag(dd[e]);rec['branches']=[]
   for j in sorted(w,key=lambda j:(-deg[j],j)):rec['branches'].append([j,search(D|{j},QQ)])
   return root
  z=search(frozenset(),Q)
  if nleaves%100==0:print('leaf',K,nleaves,'dyn',len(dnodes),flush=True)
  return z
 def target(cov,F,Q):
  i=len(tnodes);rec={'cov':cov,'Q':list(Q)};tnodes.append(rec)
  if cov==full:rec['dyn']=dynamic(Q);return i
  opts0=[]
  for h in range(len(holes)):
   if cov>>h&1:continue
   p=[(t,pack(F|E[t]))for t in opts[h]];opts0.append((sum(len(w)<=K for t,w in p),h,p))
  _,h,ps=min(opts0);rec['hole']=h;rec['branches']=[]
  for t,w in ps:
   if len(w)>K:rec['branches'].append(dict(t=t,pack=list(w[:K+1])))
   else:rec['branches'].append(dict(t=t,child=target(cov|Cv[t],F|E[t],Q+(t,))))
  return i
 try:
  target(0,frozenset(),())
 except Done as ex:print('RELAXATION-WITNESS',K,ex.args,flush=True);return None
 print('PROOF',K,'target nodes',len(tnodes),'dynamic nodes',len(dnodes),'leaves',nleaves,flush=True)
 return dict(K=K,target=tnodes,dynamic=dnodes)
if __name__=='__main__':
 K=int(sys.argv[2])if len(sys.argv)>2 else 24
 Q=solve(K)
 if Q is not None:
  s=json.dumps(Q,sort_keys=True,separators=(',',':'))+'\n'
  g=base64.b64encode(gzip.compress(s.encode(),mtime=0)).decode()
  print('SIZE',len(s),'SHA',hashlib.sha256(s.encode()).hexdigest(),'GZSIZE',len(g),flush=True)
  print('PARTS',(len(g)+44999)//45000,flush=True)
  for rr in sys.stdin:
   rr=rr.strip()
   if rr=='END':break
   k=int(rr.split()[1]);print('GZCHUNK',k,g[45000*k:45000*(k+1)],flush=True)
