"""Independent integer verifier for the pole-free physical lift sign-distance proof."""
import sys,itertools,collections,json,hashlib,gzip,base64
from pathlib import Path
D=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).parent/'polar';sys.path.insert(0,str(D))
from core import det,dot,mask
from codim import truth_witnesses
C=itertools.combinations
P=json.load(open(D/'banks.json'))[0]['P'];n=len(P);assert n==16
A=[[1,*p,dot(p,p)]for p in P]
J5=list(C(range(n),5));idx={J:i for i,J in enumerate(J5)};ds=[det([A[i]for i in J])for J in J5];assert all(ds)
J6=list(C(range(n),6));E6=[];F0=[]
allT={mask(T)for T in C(range(n),3)};absent=set()
for J in J6:
 ids=tuple(idx[J[:i]+J[i+1:]]for i in range(6));co=[(-1)**i*ds[j]for i,j in enumerate(ids)]
 assert all(co) and all(sum(v*A[j][k]for j,v in zip(J,co))==0 for k in range(5))
 assert min(sum(v>0 for v in co),sum(v<0 for v in co))>=2
 q=mask(i for i,v in zip(J,co)if v>0);z=mask(J)^q
 for h,l in [(q,z),(z,q)]:
  if h.bit_count()>3:continue
  for V in C(sorted(set(range(n))-set(J)),3-h.bit_count()):absent.add(h|mask(V))
 E6.append(set(ids));F0.append(q)
trueT=allT-absent;tr,_,checks=truth_witnesses(P);U=(1<<n)-1
assert trueT=={t for t in allT if tr[t] or tr[U^t]}=={t for t in allT if tr[t]}
holes=[mask(F)for F in C(range(n),5)if not any(mask(T)in trueT for T in C(F,3))];assert len(holes)==7 and len(trueT)==208
targets=sorted({mask(T)for f in holes for T in C([i for i in range(n)if f>>i&1],3)})
E={t:set()for t in targets};cov={t:mask(i for i,h in enumerate(holes)if t&h==t)for t in targets};opts=[[t for t in targets if cov[t]>>i&1]for i in range(len(holes))];full=(1<<len(holes))-1
for e,(J,q) in enumerate(zip(J6,F0)):
 z=mask(J)^q
 for h,l in [(q,z),(z,q)]:
  for t in targets:
   if t&h==h and not t&l:E[t].add(e)
def ordered_sign(J,D):
 q=tuple(sorted(J));s=int(ds[idx[q]]<0)^int(idx[q]in D)
 return s^sum(J[i]>J[j]for i in range(len(J))for j in range(i+1,len(J)))%2
def obligation(tag,D,Q,stats):
 if tag[0]==0:
  assert len(tag)==2;j=tag[1];J=J6[j];mk=mask(J);z=mask(k for i,k in enumerate(J)if (int(ds[idx[J[:i]+J[i+1:]]]<0)^int(idx[J[:i]+J[i+1:]]in D)^(i&1))==0)
  assert any((q&mk) in (z,mk^z)for q in Q)
  stats['conformal_obligations']+=1;return E6[j]-D
 if tag[0]==2:
  assert len(tag)==2;j=tag[1];J=J6[j];z=[int(ds[idx[J[:i]+J[i+1:]]]<0)^int(idx[J[:i]+J[i+1:]]in D)^(i&1)for i in range(6)]
  assert min(sum(z),6-sum(z))<=1;stats['convex_lift_extreme_defect_obligations']+=1
  return E6[j]-D
 assert tag[0]==1 and len(tag)==8
 B=tuple(tag[1:4]);a,b,c,d=tag[4:];assert list(B)==sorted(B)and a<b<c<d and len(set((*B,a,b,c,d)))==7
 J=[B+(a,b),B+(c,d),B+(a,c),B+(b,d),B+(a,d),B+(b,c)]
 q=[ordered_sign(I,D)for I in J];assert q[0]^q[1]==(q[2]^q[3]^1)==q[4]^q[5]
 stats['pluecker_defect_obligations']+=1
 return {idx[tuple(sorted(I))]for I in J}-D
def check_pack(rows,D,Q,stats,rem,strict):
 U=set()
 for tag in rows:
  S=obligation(tag,D,Q,stats);assert S and not(U&S);U.update(S);stats['dynamic_packed_supports']+=1;stats['dynamic_packed_determinants']+=len(S)
 assert (len(rows)>rem if strict else len(rows)==rem)
 return U
def verify(W):
 K=W['K'];trows=W['target'];drows=W['dynamic'];seen={};seenT=set();st=collections.Counter()
 def dyn(i,D,Q):
  assert 0<=i<len(drows);n=drows[i];assert tuple(n['D'])==tuple(sorted(D))and len(D)<=K
  ctx=(frozenset(D),Q)
  if i in seen:assert seen[i]==ctx;st['reused_dyn_refs']+=1;return
  seen[i]=ctx;st['dynamic_nodes']+=1;rem=K-len(D)
  if 'safe_prune'in n:
   h=n['safe_prune'];assert h.bit_count()==5;tt={mask(T)for T in C([q for q in range(16)if h>>q&1],3)};W=n['safe_blocks'];assert len(W)==10 and {t for t,x in W}==tt
   for t,x in W:
    if 'permanent'in x:assert not obligation([0,x['permanent']],D,(t,),st)
    else:check_pack([[0,j]for j in x['pack']],D,(t,),st,rem,True)
    st['safe_prune_target_blocks']+=1
   st['safe_prune_nodes']+=1;return
  if 'safe'in n:
   h=n['safe'];assert h.bit_count()==5;tt={mask(T)for T in C([q for q in range(16)if h>>q&1],3)}
   W=n['witnesses'];B=n['targets'];assert len(W)==10 and {t for t,j in W}==tt and len(B)==10 and {t for t,j in B}==tt and not tt&set(Q)
   for t,j in W:obligation([0,j],D,(t,),st);st['new_safe_witnesses']+=1
   st['new_safe_branch_nodes']+=1
   for t,j in B:dyn(j,D,Q+(t,));st['new_safe_target_edges']+=1
   return
  if 'permanent'in n:
   assert not obligation(n['permanent'],D,Q,st);st['permanent']+=1;return
  if 'pack'in n:
   check_pack(n['pack'],D,Q,st,rem,True);st['overbudget_packs']+=1;return
  limit=None
  if 'tight'in n:limit=check_pack(n['tight'],D,Q,st,rem,False);st['tight_packs']+=1
  if 'blocked'in n:
   assert limit is not None and not (obligation(n['blocked'],D,Q,st)&limit);st['blocked_tight']+=1;return
  O=obligation(n['obligation'],D,Q,st);assert O
  if limit is not None:O&=limit
  B=n['branches'];assert O and len(B)==len(O)and {j for j,c in B}==O and len({j for j,c in B})==len(B);st['dynamic_branch_nodes']+=1
  for j,c in B:
   assert j not in D;dyn(c,D|{j},Q);st['dynamic_branch_edges']+=1
 def targ(i,c,F,Q):
  assert 0<=i<len(trows) and i not in seenT;seenT.add(i);n=trows[i];assert n['cov']==c and tuple(n['Q'])==Q;st['target_nodes']+=1
  if c==full:
   st['full_target_leaves']+=1;dyn(n['dyn'],set(),Q);return
  h=n['hole'];assert not (c>>h&1);rows=n['branches'];assert len(rows)==10 and {b['t']for b in rows}==set(opts[h])
  for b in rows:
   t=b['t'];ff=F|E[t];q=Q+(t,);nc=c|cov[t]
   if 'pack'in b:
    assert len(b['pack'])>K;V=set()
    for j in b['pack']:
     assert j in ff and not (V&E6[j]);V.update(E6[j]);st['initial_pack_edges']+=1
    st['initial_packs']+=1
   else:targ(b['child'],nc,ff,q)
 targ(0,0,set(),())
 assert len(seenT)==len(trows)and len(seen)==len(drows)
 st.update(dict(K=K,physical_minors=len(J5),actual_physical_six_circuits=len(J6),guard_incidences=sum(map(len,E.values())),distinct_guard_supports=len(set.union(*E.values())),ordinary_score_checks=checks,cap_true_triples=len(trueT),old_safe_fives=len(holes)))
 return dict(st)

def collect_global(W):
 K=W['K'];ts=W['target'];dr=W['dynamic'];ctx={};seenT=set();G=[]
 def dyn(i,D,Q):
  if i in ctx:assert ctx[i]==(frozenset(D),Q);return
  n=dr[i];assert n['D']==sorted(D);ctx[i]=(frozenset(D),Q)
  if 'safe_prune' in n:
   h=n['safe_prune'];rows=[]
   for t,x in n['safe_blocks']:
    if 'permanent'in x:rows.append({'triple':t,'permanent':x['permanent'],'residual':sorted(E6[x['permanent']]-D)})
    else:rows.append({'triple':t,'pack':[[j,sorted(E6[j]-D)]for j in x['pack']]})
   G.append(dict(kind='prune',node=i,D=sorted(D),remaining=K-len(D),Q=list(Q),H=h,blocks=rows))
  if 'safe' in n:
   h=n['safe'];G.append(dict(kind='branch',node=i,D=sorted(D),remaining=K-len(D),Q=list(Q),H=h,witnesses=n['witnesses'],targets=n['targets']))
   for t,j in n['targets']:dyn(j,D,Q+(t,))
  for j,c in n.get('branches',[]):dyn(c,D|{j},Q)
 def targ(i,Q):
  assert i not in seenT;seenT.add(i);n=ts[i];assert tuple(n['Q'])==Q
  if 'dyn'in n:dyn(n['dyn'],set(),Q);return
  for z in n['branches']:
   if 'child'in z:targ(z['child'],Q+(z['t'],))
 targ(0,());assert len(ctx)==len(dr)and len(seenT)==len(ts)
 # Independently enumerate all signed GP relation indices once.
 gp=[]
 for B in C(range(16),3):
  for a,b,c,d in C([i for i in range(16)if i not in B],4):
   I=[B+(a,b),B+(c,d),B+(a,c),B+(b,d),B+(a,d),B+(b,c)]
   g=tuple(idx[tuple(sorted(J))]for J in I)
   v=[ordered_sign(J,set())for J in I];q0=(v[0]^v[1],v[2]^v[3]^1,v[4]^v[5])
   assert len(set(q0))==2
   gp.append((*g,*q0))
 # Actual current catalogue and validity; optional one-extra-flip exact old-only enumeration.
 I6={J:i for i,J in enumerate(J6)};oldend=set();oldendpoint_sources=collections.defaultdict(int);totgp=tot6=totq=0;stats=collections.Counter()
 for x in G:
  D=set(x['D']);Q=tuple(x['Q']);h=x['H'];assert h not in holes and all(any(f&t==t for t in Q)for f in holes)
  block=collections.Counter()
  for a,b,c,d,e,f,s,t,u in gp:
   p=s^(a in D)^(b in D);q=t^(c in D)^(d in D);r=u^(e in D)^(f in D);assert len({p,q,r})==2;totgp+=1
   if x['remaining']==1:
    if q==r:block[a]+=1;block[b]+=1
    elif p==r:block[c]+=1;block[d]+=1
    else:block[e]+=1;block[f]+=1
  absent=collections.Counter();newh=[]
  Cx=[]
  for i,J in enumerate(J6):
   maskj=mask(J);ids=tuple(idx[J[:k]+J[k+1:]]for k in range(6));z=mask(j for k,j in enumerate(J)if ((ds[ids[k]]>0)^bool(ids[k]in D)^bool(k&1)))
   # Cofactor orientation can globally reverse; conformal checks symmetric.
   V=maskj^z;s=min(z.bit_count(),V.bit_count());assert s>=2;tot6+=1
   assert all((t&maskj)not in(z,V)for t in Q);totq+=len(Q)
   if x['remaining']==1 and s==2:
    rare=z if z.bit_count()==2 else V
    for j,k in zip(J,ids):
     if rare>>j&1:block[k]+=1
   for a,b in ((z,V),(V,z)):
    if a.bit_count()>3:continue
    for E in C([j for j in range(16)if j not in J],3-a.bit_count()):absent[a|mask(E)]+=1
   Cx.append(z)
  truth=allT-set(absent);safe=[mask(F)for F in C(range(16),5)if not any(mask(T) in truth for T in C(F,3))]
  assert h in safe and not(set(holes)&set(safe))
  x['catalogue']={'true_triples':len(truth),'safe_fives':len(safe),'safe_masks':safe,'gains':len(truth-trueT),'losses':len(trueT-truth)}
  if x['remaining']==0:
   oldend.add(tuple(sorted(D)));oldendpoint_sources[x['node']]+=1
  elif x['remaining']==1:
   oldend.add(tuple(sorted(D)));oldendpoint_sources[x['node']]+=1
   # Any one additional D coordinate must be a valid single switch. Compute
   # exact affected six-circuit catalogue for each candidate by local deltas,
   # checking every old-five coverage after the possible switch.
   for j in range(len(J5)):
    if j in D or block[j]:continue
    B=J5[j];bm=mask(B);U0=0;common=None
    for w in range(16):
     if w in B:continue
     J=tuple(sorted((*B,w)));i=I6[J];z=Cx[i];mk=mask(J)
     if not(z>>B[0]&1):z^=mk
     if common is None:common=z&bm
     else:assert common==z&bm
     U0|=z
    V0=U0^(((1<<16)-1)^bm);C0=[a for a in(U0,U0^((1<<16)-1))if a.bit_count()==3];C1=[a for a in(V0,V0^((1<<16)-1))if a.bit_count()==3]
    T0=set(truth)
    if C0 and absent[C0[0]]==11:T0.add(C0[0])
    if C1 and absent[C1[0]]==0:T0.remove(C1[0])
    if all(any(f&t==t for t in T0)for f in holes):oldend.add(tuple(sorted(D|{j})));oldendpoint_sources[x['node']]+=1
  else:stats['unhandled_old_endpoint_extension_nodes']+=1
  stats[x['kind']+'_nodes']+=1
  stats['new_target_blocks']+=10
 return dict(global_states=G,full_GP=totgp,full_convex=tot6,full_Q=totq,counts=dict(stats),oldcover_endpoint_sizes=dict(collections.Counter(len(D)for D in oldend)),oldcover_endpoints=[list(D)for D in sorted(oldend,key=lambda D:(len(D),D))],oldcover_endpoint_sources=dict(oldendpoint_sources))
if __name__=='__main__':
 if len(sys.argv)>2:raw=Path(sys.argv[2]).read_bytes()
 else:
  L=[]
  for rr in sys.stdin:
   if rr.strip()=='END':break
   L.append(rr.strip())
  raw=gzip.decompress(base64.b64decode(''.join(L)))
 print('RAW',len(raw),hashlib.sha256(raw).hexdigest(),flush=True)
 W=json.loads(raw);z=verify(W);q=json.dumps(z,sort_keys=True,separators=(',',':'))+'\n';print('TOTAL',z,flush=True);print('REPLAY',q,end='',flush=True)
 e=collect_global(W);s=json.dumps(e,sort_keys=True,separators=(',',':'))+'\n';print('GLOBALDETAIL',len(s),hashlib.sha256(s.encode()).hexdigest(),flush=True);g=base64.b64encode(gzip.compress(s.encode(),mtime=0)).decode();print('DETAILSIZE',len(g),flush=True)
 for rr in sys.stdin:
  rr=rr.strip()
  if rr=='END':break
  k=int(rr.split()[1]);print('DETAILCHUNK',k,g[45000*k:45000*(k+1)],flush=True)
