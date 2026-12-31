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
def verify_target(W):
 K=W['K'];T=W['target'];L=W['leaves'];seen=set();leaf=set();st=collections.Counter()
 def f(i,c,F,Q):
  assert i not in seen and 0<=i<len(T);seen.add(i);z=T[i];assert z['cov']==c and tuple(z['Q'])==Q
  if c==full:
   j=z['dyn'];assert j not in leaf and tuple(L[j])==Q;leaf.add(j);return
  h=z['hole'];assert not(c>>h&1);B=z['branches'];assert len(B)==10 and {a['t']for a in B}==set(opts[h])
  for a in B:
   t=a['t'];q=Q+(t,);nf=F|E[t];nc=c|cov[t]
   if 'pack'in a:
    V=set();assert len(a['pack'])>K
    for j in a['pack']:assert j in nf and not (V&E6[j]);V.update(E6[j]);st['old_pack_supports']+=1
    st['old_packs']+=1
   else:f(a['child'],nc,nf,q)
 f(0,0,set(),());assert len(seen)==len(T)and len(leaf)==len(L)==len(set(leaf))
 return dict(K=K,target_nodes=len(T),leaves=len(L),**st)
def verify_batch(W,L):
 K=W['K'];drows=W['dynamic'];seen={};seenT=set();st=collections.Counter()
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
 expected={int(i):tuple(q)for i,q in L};R=W['roots'];assert len(R)==len(expected)and {i for i,j in R}==set(expected)
 for i,j in R:dyn(j,set(),expected[i]);st['full_target_leaves']+=1
 assert len(seen)==len(drows)
 st['K']=K
 return dict(st)
def read_parts(P,base,parts,nbytes,sha):
 x=''.join((P/(base+'-'+str(i).zfill(2)+'.b64')).read_text().strip()for i in range(parts))
 R=gzip.decompress(base64.b64decode(x,validate=True));assert len(R)==nbytes and hashlib.sha256(R).hexdigest()==sha
 return json.loads(R)
P=Path(sys.argv[2]);M=json.loads((P/'manifest.json').read_text())
assert M['K']==31
W=read_parts(P,'target',M['target']['parts'],M['target']['bytes'],M['target']['sha256'])
t=verify_target(W);assert t==M['target']['audit'];print('TARGET PASS',t,flush=True)
L=W['leaves'];seen=set();total=collections.Counter()
for B in M['batches']:
 start,end=B['start'],B['end']
 assert end>start and not seen.intersection(range(start,end))and 0<=start<end<=len(L)
 W0=read_parts(P,B['base'],B['parts'],B['bytes'],B['sha256']);assert W0['K']==31
 a=verify_batch(W0,[[i,L[i]]for i in range(start,end)]);assert a==B['audit'];seen.update(range(start,end));total.update({k:v for k,v in a.items()if k!='K'})
 print('BATCH PASS',start,end,a,flush=True)
assert seen==set(range(len(L)))and len(seen)==3897
assert dict(total)==M['dynamic_totals']
print('TOTAL PASS',len(seen),dict(total),flush=True)
