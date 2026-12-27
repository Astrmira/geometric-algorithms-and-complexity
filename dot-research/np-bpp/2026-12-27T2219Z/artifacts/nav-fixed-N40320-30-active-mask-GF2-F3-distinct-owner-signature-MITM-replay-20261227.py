import json,hashlib,collections,sys,time,zlib,base64
raw=open(sys.argv[1],'rb').read();assert hashlib.sha256(raw).hexdigest()=='245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e';R=json.loads(raw)['rows'];blocks=json.load(open(sys.argv[2]));twins=json.load(open(sys.argv[3]));proj=[]
for p in sys.argv[4:]:proj+=json.load(open(p))
assert len(blocks)==len(twins)==len(proj)==48
def sha(x):return hashlib.sha256(json.dumps(x,separators=(',',':'),sort_keys=True).encode()).hexdigest()
assert sha(proj)=='93a804b9ebf1f16a6162d6d9057adc44cac6a22f680c976f21b8dbae8876819b'
# Code F3^3 in radix3; all arithmetic componentwise.
dig=[(i%3,(i//3)%3,i//9) for i in range(27)]
def enc(d):return d[0]+3*d[1]+9*d[2]
plus=[[enc(tuple((a+b)%3 for a,b in zip(dig[i],dig[j]))) for j in range(27)] for i in range(27)]
neg=[enc(tuple((-a)%3 for a in d)) for d in dig]
layers={'T1':(1,0,1),'T2':(2,0,0),'P':(0,0,2),'C':(0,2,1),'MC':(0,1,0),'MD':(0,0,1),'J':(0,2,2)}
PAIRCAP=50000000;TIMECAP=180;start=time.monotonic();tests=0;results=[];allR=set();allV=set();identity_checks=0
def ownerlayers(B,T):
 d={};part=set(T['components'][0]);assert len(part)==48
 for E in T['E']:
  for a,b,r in E:assert (a in part)==(b in part);d[r]='T1' if a in part else 'T2'
 assert sum(v=='T1' for v in d.values())==sum(v=='T2' for v in d.values())==72
 for key,lab in [('pair_rows','P'),('H_cubic_rows','C'),('H_nonterminal_C_matching_rows','MC'),('H_nonterminal_D_matching_rows','MD'),('J_cubic_rows','J')]:
  for r in B[key]:assert r not in d;d[r]=lab
 assert len(d)==576;return d
def rep_add(D,s,i,j,patterns):
 a,b=patterns[i][0],patterns[j][0];assert a!=b
 if s not in D:
  D[s]=([i,j],a,b,None,None);return
 # first pair endpoints remain fixed; preserve intersection of all pairs avoiding each one.
 L,f,g,I,J=D[s];P={a,b};newI=I;newJ=J
 if f not in P:newI=frozenset(P) if I is None else I&P
 if g not in P:newJ=frozenset(P) if J is None else J&P
 if newI!=I or newJ!=J:
  L=L+[i,j];assert len(L)<=14
  D[s]=(L,f,g,newI,newJ)
def rep_query(D,s,i,j,patterns):
 a,b=patterns[i][0],patterns[j][0]
 q=D.get(s)
 if q:
  L=q[0]
  for k,h in zip(L[0::2],L[1::2]):
   if patterns[k][0] not in (a,b) and patterns[h][0] not in (a,b):return (k,h)
 return None
for B,T,prev in zip(blocks,twins,proj):
 rid=B['region'];assert rid==prev['region'] and B['zero_ids']==T['zero_ids'];V=B['materials'];Z=B['zero_ids'];D=B['bD'];C=B['bC'];lab=ownerlayers(B,T)
 rr=sum((B[k] for k in ('twin_rows','pair_rows','H_cubic_rows','H_nonterminal_C_matching_rows','H_nonterminal_D_matching_rows','J_cubic_rows')),[]);assert set(rr)==set(lab) and len(rr)==576 and not allR.intersection(rr) and not allV.intersection(V);allR.update(rr);allV.update(V)
 mat=collections.Counter(v for r in rr for v in R[r]);assert set(mat)==set(V) and {v for v,d in mat.items() if d==2}==set(D) and all(d in (2,3) for d in mat.values())
 # Independently verify exact mod3 row-algebra identity at every material and constant.
 for j in range(3):
  c=collections.Counter();s=0
  for r,g in lab.items():
   w=layers[g][j];s+=w
   for v in R[r]:c[v]+=w
  assert s%3==0 and all(w%3==0 for w in c.values());identity_checks+=1
 local={v:i for i,v in enumerate(V)};n=len(V);pair={}
 for r in B['pair_rows']:
  z,=[v for v in R[r] if v in Z];c,=[v for v in R[r] if v in C];b,=[v for v in R[r] if v in D];pair[z]=(c,b,r)
 for mm in prev['menus']:
  if mm['status']!='reject_parity':continue
  mask=int(mm['twin_active_mask'],16);A=mask.bit_count()
  # Full physical equations, actual hard Z pins and soft pair pins.
  eq=[(sum(1<<local[v] for v in R[r]),1,['row',r]) for r in rr];pairpin={}
  zv={z:1-((mask>>i)&1) for i,z in enumerate(Z)}
  for z,b in zv.items():
   eq.append((1<<local[z],b,['Z_hard',z,b]))
   if b:
    c,d,r=pair[z];i=len(eq);eq.append((1<<local[c],0,['pair_pin',r,c]));j=len(eq);eq.append((1<<local[d],0,['pair_pin',r,d]));pairpin[r]=(i,j)
  P={};deps=[];target=0
  for i,(x,b,meta) in enumerate(eq):
   pr=1<<i
   while x:
    j=x.bit_length()-1
    if j not in P:P[j]=(x,b,pr);break
    y,c,p=P[j];x^=y;b^=c;pr^=p
   else:
    # Any dependent row has unique newest equation ID, so full independent dependency basis.
    assert pr.bit_length()-1==i
    t=0;u=0;z=pr
    while z:
     q=z&-z;k=q.bit_length()-1;z^=q;a,c,m=eq[k];t^=a;u^=c
    assert t==0 and u==b
    target|=b<<len(deps);deps.append(pr)
  assert target!=0 and len(deps)==len(eq)-len(P)
  sig=[0]*len(eq)
  for j,d in enumerate(deps):
   z=d
   while z:
    q=z&-z;i=q.bit_length()-1;z^=q;sig[i]|=1<<j
  # Verify target RHS via full signature summation.
  rhs=0
  for i,(x,b,m) in enumerate(eq):
   if b:rhs^=sig[i]
  assert rhs==target
  patterns=[]
  for i,r in enumerate(rr):
   code=enc(layers[lab[r]])
   rowz=[zv[v] for v in R[r] if v in zv]
   assert len(rowz)<=1
   if r in pairpin:
    j,k=pairpin[r];assert rowz==[1]
    vals=[(sig[i]^sig[j],code,'count2_pinC'),(sig[i]^sig[k],code,'count2_pinD'),(sig[j]^sig[k],neg[code],'count3_both')]
   else:
    poss=[k for k in (0,2,3) if not rowz or rowz[0]<=k<=rowz[0]+2]
    vals=[(sig[i] if (k-1)&1 else 0,code if (k-1)%3==1 else neg[code],'count'+str(k)) for k in poss]
   seen=set()
   for f,c,t in vals:
    assert c!=0
    if (f,c) in seen:continue
    seen.add((f,c));patterns.append((r,f,c,t))
  single={}
  for i,(r,f,c,t) in enumerate(patterns):
   s=(f,c);L=single.setdefault(s,[])
   if len(L)<3 and r not in [patterns[k][0] for k in L]:L.append(i)
  witness=None;lb=3;status='unknown'
  # Weight1 impossible mod3; check complete weight2.
  for i,(r,f,c,t) in enumerate(patterns):
   for j in single.get((target^f,neg[c]),[]):
    if patterns[j][0]!=r:witness=[i,j];lb=2;status='exact_signature_min2';break
   if witness:break
  if not witness:
   pairdict={};four=None;complete=True
   for i,(r,f,c,t) in enumerate(patterns):
    for j in range(i+1,len(patterns)):
     o,h,g,tt=patterns[j]
     if o==r:continue
     tests+=1
     if tests>PAIRCAP or (tests%100000==0 and time.monotonic()-start>TIMECAP):complete=False;break
     s=(f^h,plus[c][g]);cs=(target^s[0],neg[s[1]])
     for k in single.get(cs,[]):
      if patterns[k][0] not in (r,o):witness=[i,j,k];lb=3;status='exact_signature_min3';break
     if witness:break
     if four is None:
      v=rep_query(pairdict,cs,i,j,patterns)
      if v is not None:four=[i,j,*v]
      else:rep_add(pairdict,s,i,j,patterns)
    if witness or not complete:break
   if not witness:
    if complete:
     if four is not None:witness=four;lb=4;status='exact_signature_min4'
     else:lb=5;status='excluded_through4'
    else:
     if four is not None:witness=four
     lb=3;status='UNKNOWN_cap_beyond2'
   del pairdict
  if witness:
   f=0;c=0;owners=set()
   for i in witness:
    r,v,s,t=patterns[i];assert r not in owners;owners.add(r);f^=v;c=plus[c][s]
   assert f==target and c==0
  # Save compressed exact dependency basis and physical signature bank.
  full={'region':rid,'mask':hex(mask),'A':A,'equations':[m for x,b,m in eq],'deps':[hex(x) for x in deps],'rhs_target':hex(target),'owner_patterns':[[r,hex(f),c,t] for r,f,c,t in patterns],'witness_indices':witness,'lower':lb,'status':status}
  content=json.dumps(full,separators=(',',':'),sort_keys=True).encode();comp=base64.b64encode(zlib.compress(content,9)).decode()
  rec={'region':rid,'A':A,'mask':hex(mask),'dep_dim':len(deps),'patterns':len(patterns),'lower_Q':lb,'status':status,'signature_sha':hashlib.sha256(content).hexdigest(),'signature_zlib_base64_sha':hashlib.sha256(comp.encode()).hexdigest(),'signature_b64_chars':len(comp),'candidate_representation':[[patterns[i][0],patterns[i][3]] for i in witness] if witness else []}
  results.append(rec);print('MASK',json.dumps(rec,separators=(',',':')),flush=True)
  print('BANK',rid,hex(mask),comp,flush=True)
assert len(allR)==27648 and len(allV)==28800 and identity_checks==144 and len(results)==30
print('SUMMARY',json.dumps({'masks':len(results),'mod3_identities_actual':identity_checks,'status_hist':dict(collections.Counter(x['status'] for x in results)),'lower_hist':dict(collections.Counter(x['lower_Q'] for x in results)),'pairtests':tests,'elapsed':time.monotonic()-start,'result_sha':sha(results)},separators=(',',':')),flush=True)
