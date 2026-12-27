import sys,json,hashlib,collections,time,math,struct
R=json.load(open(sys.argv[1]))['rows'];raw=open(sys.argv[1],'rb').read();assert hashlib.sha256(raw).hexdigest()=='245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e'
N=len(R);blocks=json.load(open(sys.argv[2]));twins=json.load(open(sys.argv[3]));lines=open(sys.argv[4]).read().splitlines()
def sha(x):return hashlib.sha256(json.dumps(x,separators=(',',':'),sort_keys=True).encode()).hexdigest()
menus={}
for l in lines:
 if l.startswith('REGION '):
  s=int(l.split()[1]);assert 'COMPLETE 1' in l;menus[s]=[]
 elif l.startswith('  WORD '):
  p=l.split();menus[s].append((int(p[1],16),int(p[3],16)))
assert len(blocks)==len(twins)==len(menus)==48 and sum(map(len,menus.values()))==132
adj=[[] for _ in range(N)]
for r,row in enumerate(R):
 for v in row:adj[v].append(r)
assert all(len(x)==3 for x in adj)
ops=0;OPCAP=5000000;STATECAP=2000000;DIMCAP=16;TIMECAP=60;start=time.monotonic();states=0;allR=set();allV=set();results=[]
def ins(P,x,b,proof):
 global ops
 while x:
  j=x.bit_length()-1
  if j not in P:P[j]=(x,b,proof);return None
  y,c,p=P[j];x^=y;b^=c;proof^=p;ops+=1
  if ops>OPCAP or time.monotonic()-start>TIMECAP:raise RuntimeError('CAP')
 if b:return proof
 return None
def rk_basis(xs):
 P={};basis=[];reps={}
 for a in xs:
  x=a;rep=0
  while x:
   j=x.bit_length()-1
   if j not in P:break
   y,c=P[j];x^=y;rep^=c
  if x:
   j=len(basis);basis.append(a);P[x.bit_length()-1]=(x,rep^(1<<j));reps[a]=1<<j
  else:reps[a]=rep
 return basis,reps
try:
 for B in blocks:
  rid=B['region'];Z=B['zero_ids'];C=B['bC'];D=B['bD'];V=B['materials'];T=twins[rid]
  assert Z==T['zero_ids'] and len(Z)==len(C)==len(D)==72 and len(V)==600 and len(set(V))==600 and not allV.intersection(V)
  allV.update(V)
  rr=sum((B[k] for k in ('twin_rows','pair_rows','H_cubic_rows','H_nonterminal_C_matching_rows','H_nonterminal_D_matching_rows','J_cubic_rows')),[])
  assert len(rr)==len(set(rr))==576 and not allR.intersection(rr);allR.update(rr)
  mat=collections.Counter(v for r in rr for v in R[r]);assert set(mat)==set(V) and {v for v,d in mat.items() if d==2}==set(D) and all(d in (2,3) for d in mat.values())
  for v in V:
   assert len(set(adj[v])&set(rr))==(2 if v in D else 3)
  local={v:i for i,v in enumerate(V)};n=len(V);pair={}
  for r in B['pair_rows']:
   z,=[v for v in R[r] if v in Z];c,=[v for v in R[r] if v in C];d,=[v for v in R[r] if v in D]
   assert z not in pair;pair[z]=(c,d,r)
  assert set(pair)==set(Z)
  # Reorder actual bD exposed boundary by paired real z IDs.
  DD=[pair[z][1] for z in Z]
  assert len(set(DD))==72
  eq=[(sum(1<<local[v] for v in R[r]),1,['row',r]) for r in rr]
  P0={}
  for j,(x,b,pv) in enumerate(eq):assert ins(P0,x,b,1<<j) is None
  base_rank=len(P0)
  out=[]
  for word,mask in menus[Z[0]]:
   A=mask.bit_count();assert mask>>72==0 and word>>96==0
   # Verify genuine actual supplied exact twin word on all144 twin-owned rows.
   for i,(z,E) in enumerate(zip(Z,T['E'])):
    zb=1-((mask>>i)&1)
    for a,b,r in E:
     assert set(R[r])=={z,T['materials'][a],T['materials'][b]}
     assert ((word>>a)&1)+((word>>b)&1)+zb==1
   row={'twin_active_mask':hex(mask),'A':A}
   if A%6:
    row['status']='reject_count_mod6';out.append(row);continue
   E_target=A//2
   pins=[]
   for i,z in enumerate(Z):
    b=1-((mask>>i)&1);pins.append((1<<local[z],b,['Z',z,b]))
    if b:
     c,d,r=pair[z];pins.extend([(1<<local[c],0,['pair_inactive',r,c]),(1<<local[d],0,['pair_inactive',r,d])])
   P=P0.copy();full=eq+pins;conf=None
   for j,(x,b,pv) in enumerate(pins,len(eq)):
    conf=ins(P,x,b,1<<j)
    if conf is not None:break
   if conf is not None:
    x=0;b=0;where=[]
    while conf:
     q=conf&-conf;j=q.bit_length()-1;conf^=q;y,c,pv=full[j];x^=y;b^=c;where.append(pv)
    assert x==0 and b==1
    row.update(status='reject_parity',proof=where);out.append(row);continue
   free=[i for i in range(n) if i not in P];idx={i:j for j,i in enumerate(free)};norm=[0]*n;off=[0]*n
   for i in range(n):
    if i in idx:norm[i]=1<<idx[i];continue
    x,b,pr=P[i];x^=1<<i
    while x:
     q=x&-x;j=q.bit_length()-1;x^=q;assert j<i;norm[i]^=norm[j];b^=off[j]
    off[i]=b
   for x,b,pv in full:
    y=0;c=b
    while x:
     q=x&-x;j=q.bit_length()-1;x^=q;y^=norm[j];c^=off[j]
    assert y==0 and c==0
   bn=[norm[local[v]] for v in DD];bo=[off[local[v]] for v in DD]
   basis,reps=rk_basis(bn);k=len(basis);br=[reps[a] for a in bn]
   # Actual projected affine bD model, axes independent by construction.
   ob=sum(b<<i for i,b in enumerate(bo));cols=[sum(((a>>j)&1)<<i for i,a in enumerate(br)) for j in range(k)]
   assert len(rk_basis(cols)[0])==k
   cnt=collections.defaultdict(lambda:[0,0])
   for a,b in zip(br,bo):cnt[a][b]+=1
   fixed=cnt.pop(0,[0,0])[1];mn=fixed+sum(min(v) for v in cnt.values());mx=fixed+sum(max(v) for v in cnt.values())
   gg=0
   for u,v in cnt.values():gg=math.gcd(gg,abs(u-v))
   row.update(projected_dim=k,full_free=len(free),E_target=E_target,bD_offset=hex(ob),bD_columns=[hex(c) for c in cols],weight_min_relax=mn,weight_max_relax=mx,weight_gcd=gg)
   if E_target<mn or E_target>mx or (gg and (E_target-mn)%gg) or (not gg and E_target!=mn):
    row['status']='reject_weight_relax';out.append(row);continue
   if k<=DIMCAP and states+(1<<k)<=STATECAP:
    states+=1<<k;val=ob;prev=0;hist=collections.Counter();hit=0;H=hashlib.sha256()
    for i in range(1<<k):
     if i:
      g=i^(i>>1);d=g^prev;j=(d&-d).bit_length()-1;val^=cols[j];prev=g
     w=val.bit_count();hist[w]+=1
     if w==E_target:hit+=1;H.update(val.to_bytes(9,'little'))
    row.update(status='weight_possible' if hit else 'reject_exact_weight',weight_hist=dict(sorted(hist.items())),target_count=hit,target_bD_mask_stream_sha=H.hexdigest())
   else:row['status']='weight_UNKNOWN_keep'
   out.append(row)
  rec={'region':rid,'first_zero':Z[0],'base_rank':base_rank,'row_ids_sha':sha(sorted(rr)),'material_ids_sha':sha(V),'bD_order':DD,'menus':out}
  results.append(rec);print('PREFIX',len(results),json.dumps(rec,separators=(',',':')),flush=True)
except RuntimeError as e:
 print('UNKNOWN CAP',len(results),ops,states,time.monotonic()-start,flush=True);raise SystemExit
assert len(allR)==27648 and len(allV)==28800
allm=[z for r in results for z in r['menus']]
res={'regions':len(results),'rows':len(allR),'materials':len(allV),'base_rank_hist':dict(collections.Counter(x['base_rank'] for x in results)),'all_masks':len(allm),'status_hist':dict(collections.Counter(x['status'] for x in allm)),'projected_dim_hist':dict(collections.Counter(x['projected_dim'] for x in allm if 'projected_dim' in x)),'active_survivors':[(r['region'],x['A'],x['status'],x.get('projected_dim')) for r in results for x in r['menus'] if x['A'] and x['status'] in ['weight_possible','weight_UNKNOWN_keep']],'ops':ops,'projected_states':states,'data_sha':sha(results)}
print('SUMMARY',json.dumps(res,separators=(',',':')),flush=True)
