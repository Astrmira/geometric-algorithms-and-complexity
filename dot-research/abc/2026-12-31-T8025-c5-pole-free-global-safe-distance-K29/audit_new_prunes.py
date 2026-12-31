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

def audit_new_prunes(W):
 K=W['K'];assert K==29;ts=W['target'];dr=W['dynamic'];contexts={};tn=set()
 def dyn(i,D,Q):
  assert 0<=i<len(dr);n=dr[i];assert set(n['D'])==D and len(D)<=K
  if i in contexts:assert contexts[i]==(frozenset(D),Q);return
  contexts[i]=(frozenset(D),Q)
  if 'branches' in n:
   for j,c in n['branches']:dyn(c,D|{j},Q)
  if 'safe' in n:
   for t,c in n['targets']:dyn(c,D,Q+(t,))
 def targ(i,Q):
  assert i not in tn and 0<=i<len(ts);tn.add(i);n=ts[i];assert tuple(n['Q'])==Q
  if 'dyn' in n:dyn(n['dyn'],set(),Q);return
  for row in n['branches']:
   if 'child'in row:targ(row['child'],Q+(row['t'],))
 targ(0,());assert len(contexts)==len(dr)and len(tn)==len(ts)
 details=[];totGP=0;tot6=0;totQ=0;counters=collections.Counter()
 for i,n in enumerate(dr):
  if 'safe_prune' not in n:continue
  D,Q=contexts[i];h=n['safe_prune'];W=n['safe_blocks'];rem=K-len(D)
  assert 0<h<1<<16 and h.bit_count()==5 and h not in holes
  assert not any(h&t==t for t in Q)
  assert all(any(f&t==t for t in Q)for f in holes) # all OLD safe fives already covered by selected triples
  # Literal globally necessary validity at this state plus all selected triples true.
  for J,j0 in zip(J6,F0):
   mk=mask(J);z=mask(k for a,k in enumerate(J)if (int(ds[idx[J[:a]+J[a+1:]]]<0)^int(idx[J[:a]+J[a+1:]]in D)^(a&1))==0)
   assert min(z.bit_count(),(mk^z).bit_count())>=2;tot6+=1
   assert all((q&mk)not in(z,mk^z)for q in Q);totQ+=len(Q)
  for B in C(range(16),3):
   for a,b,c,d in C([q for q in range(16)if q not in B],4):
    q=[ordered_sign(J,D)for J in (B+(a,b),B+(c,d),B+(a,c),B+(b,d),B+(a,d),B+(b,c))]
    assert not (q[0]^q[1]==q[2]^q[3]^1==q[4]^q[5]);totGP+=1
  tt={mask(T)for T in C([q for q in range(16)if h>>q&1],3)}
  assert len(W)==10 and {t for t,x in W}==tt
  rows=[]
  for t,x in W:
   if 'permanent'in x:
    j=x['permanent'];assert 0<=j<len(J6);z=obligation([0,j],D,(t,),counters);assert not z;row={'triple':t,'permanent':j,'residual_ids':[]}
   else:
    pp=x['pack'];assert len(pp)>rem and all(0<=j<len(J6)for j in pp);VV=set();S=[]
    for j in pp:
     z=obligation([0,j],D,(t,),counters);assert z and not z&VV;VV.update(z);S.append([j,sorted(z)])
    row={'triple':t,'pack_size':len(pp),'residual_supports':S}
   rows.append(row)
  details.append({'node':i,'D':sorted(D),'remaining':rem,'Q':list(Q),'new_safe_five_mask':h,'new_safe_labels':[i for i in range(16)if h>>i&1],'old_fives_all_covered':True,'blocks':rows})
 assert len(details)==4
 return {'details':details,'safe_prune_target_blocks':sum(len(x['blocks'])for x in details),'explicit_new_safe_branch_nodes':sum('safe'in x for x in dr),'full_GP_checks':totGP,'full_convex_extreme_checks':tot6,'full_selected_Q_circuit_checks':totQ,'conformal_obligations_in_prunes':counters['conformal_obligations']}
if __name__=='__main__':
 if len(sys.argv)>2:raw=Path(sys.argv[2]).read_bytes()
 else:
  L=[]
  for rr in sys.stdin:
   if rr.strip()=='END':break
   L.append(rr.strip())
  raw=gzip.decompress(base64.b64decode(''.join(L)))
 assert len(raw)==17545328 and hashlib.sha256(raw).hexdigest()=='8efb96a46765705a8bb202fd84f3111ce631cec7f870d7aa8993656c0ae8d6d4'
 r=audit_new_prunes(json.loads(raw));s=json.dumps(r,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(s),'SHA',hashlib.sha256(s.encode()).hexdigest(),flush=True);print('RAW',s,end='',flush=True)
