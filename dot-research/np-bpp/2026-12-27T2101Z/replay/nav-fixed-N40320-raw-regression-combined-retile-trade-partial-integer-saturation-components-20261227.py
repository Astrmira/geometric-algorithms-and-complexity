import json,struct,hashlib,collections,itertools,time,math
import sys
if len(sys.argv)!=4: raise SystemExit('usage: python replay.py <raw-json> <raw-derived-alias-json> <raw-derived-dictionary-bin>')
RAW, ALIAS, DICT = sys.argv[1:4]
PAIR_CAP=2_000_000; TRADE_CAP=5_000_000; TRADE_ROUNDS=2; DIV_CAP=1000; BIT_CAP=128; MOD=65521; RECHART_ROUNDS=2
raw_bytes=open(RAW,'rb').read(); raw=json.loads(raw_bytes); N=raw['N']; R=raw['rows']; A=json.load(open(ALIAS)); b=open(DICT,'rb').read(); M,P=struct.unpack('<II',b[:8]); D=A['dim']; F=[int.from_bytes(b[8+i*P*8:8+(i+1)*P*8],'little') for i in range(M)]
norm=[F[c] if c>=0 else 0 for c,o in A['read']]; off=[1]*N
assert len(R)==N and len(norm)==N and len({tuple(sorted(r)) for r in R})==N
deg=[0]*N
for row in R:
 assert len(row)==len(set(row))==3 and all(0<=v<N for v in row)
 for v in row:deg[v]+=1
 assert norm[row[0]]^norm[row[1]]^norm[row[2]]==0
assert all(x==3 for x in deg)
def sha(x):return hashlib.sha256(json.dumps(x,separators=(',',':'),sort_keys=True).encode()).hexdigest()
def chart_check(norm,off):
 for u,v,w in R:
  assert norm[u]^norm[v]^norm[w]==0 and off[u]^off[v]^off[w]==1
def components(norm,off):
 freq=collections.Counter(norm);forms=sorted(x for x in freq if x);piv={};basis=[];reps={}
 for a in forms:
  x=a;rep=0
  while x:
   q=x.bit_length()-1
   if q not in piv:break
   v,r=piv[q];x^=v;rep^=r
  if x:
   j=len(basis);basis.append(a);piv[x.bit_length()-1]=(x,rep^(1<<j));reps[a]=1<<j
  else:reps[a]=rep
 par=list(range(len(basis)))
 def find(x):
  while par[x]!=x:par[x]=par[par[x]];x=par[x]
  return x
 def union(a,b):
  a,b=find(a),find(b)
  if a!=b:par[b]=a
 for a,rep in reps.items():
  q=(rep&-rep).bit_length()-1;z=rep
  while z:
   bit=z&-z;j=bit.bit_length()-1;union(q,j);z^=bit
 ci={a:find((rep&-rep).bit_length()-1) for a,rep in reps.items()}
 stats={}
 for i in range(len(basis)):
  k=find(i);stats.setdefault(k,[0,0,0,0,0]);stats[k][0]+=1
 for a,w in freq.items():
  if a:stats[ci[a]][1]+=w
 constant_only=constant_bad=0
 for row in R:
  ids={ci[norm[v]] for v in row if norm[v]}
  assert len(ids)<=1
  if not ids:
   constant_only+=1;constant_bad+=int(sum(off[v] for v in row)!=1)
  else:
   s=stats[next(iter(ids))];s[2]+=1
   for v in row:
    if norm[v]==0:s[3+off[v]]+=1
 hist=collections.Counter(tuple(s) for s in stats.values())
 for s in stats.values():assert 3*s[2]==3*s[1]+s[3]+s[4]
 return {'rank':len(basis),'components':len(stats),'maxdim':max((s[0] for s in stats.values()),default=0),'maxmass':max((s[1] for s in stats.values()),default=0),'const_materials':freq.get(0,0),'const_selected':sum(off[v] for v in range(N) if norm[v]==0),'constant_only':constant_only,'constant_bad':constant_bad,'dim_le16':sum(s[0]<=16 for s in stats.values()),'mass_dim_le16':sum(s[1] for s in stats.values() if s[0]<=16),'hist':[list(s)+[c] for s,c in sorted(hist.items(),reverse=True)]}
def bank(norm,off):
 g=[(a<<1)|(o^1) for a,o in zip(norm,off)];gset=sorted(set(g));idx={v:i for i,v in enumerate(gset)};types=[idx[x] for x in g]
 freq=collections.Counter(types);orig=collections.Counter(tuple(sorted(types[v] for v in row)) for row in R)
 assert all(gset[a]^gset[b]^gset[c]==0 for a,b,c in orig)
 if len(gset)*(len(gset)+1)//2>PAIR_CAP:return gset,types,freq,orig,None,{'cap':'candidate-pairs','type_count':len(gset)}
 cand=set()
 for i,a in enumerate(gset):
  for j in range(i,len(gset)):
   k=idx.get(a^gset[j])
   if k is not None and k>=j:cand.add((i,j,k))
 assert set(orig)<=cand
 pos=set(orig);trace=[];rounds=[]
 for it in range(TRADE_ROUNDS):
  rows=sorted(pos);new={};attempt=0;cap=False
  for i,T in enumerate(rows):
   if cap:break
   for J in rows[i:]:
    if cap:break
    for JJ in sorted(set(itertools.permutations(J))):
     attempt+=1
     if attempt>TRADE_CAP:cap=True;break
     K=tuple(idx.get(gset[a]^gset[b],-1) for a,b in zip(T,JJ))
     if -1 in K or tuple(sorted(K)) not in pos:continue
     cols=[tuple(sorted((a,b,c))) for a,b,c in zip(T,JJ,K)]
     assert all(t in cand for t in cols)
     assert collections.Counter(T+JJ+K)==collections.Counter(sum(cols,()))
     for c in cols:
      if c not in pos and c not in new:new[c]=(T,J,tuple(sorted(K)),cols)
  for c,w in sorted(new.items()):trace.append([c,w])
  pos.update(new)
  rounds.append({'start':len(rows),'new':len(new),'attempts':min(attempt,TRADE_CAP),'cap':cap,'end':len(pos)})
  if not new or pos==cand:break
 return gset,types,freq,orig,pos,{'types':len(gset),'original':len(orig),'candidate':len(cand),'positive_lower':len(pos),'complete_positive':pos==cand,'rounds':rounds,'trade_hash':sha(trace),'first_trades':trace[:3]}
def mk_eq(gset,orig,pos):
 m=len(gset);eq=[]
 for T in sorted(pos):
  row=dict(collections.Counter(T));row[m]=1;eq.append(row)
 for i,g in enumerate(gset):
  if g>>1==0:eq.append({i:1,m:(g^1)&1} if (g^1)&1 else {i:1})
  if g&1: # complement counterpart is g^1
   j=next((j for j in [lookup.get(g^1)] if j is not None),None)
   if j is not None:eq.append({i:1,j:1,m:1})
 return eq
def sat(gset,pos):
 global lookup
 lookup={g:i for i,g in enumerate(gset)};m=len(gset);eq=mk_eq(gset,None,pos)
 piv={};chosen=[]
 for i,row in enumerate(eq):
  x={j:v%MOD for j,v in row.items() if v%MOD}
  while x:
   q=min(x);v=x[q]
   if q not in piv:
    inv=pow(v,MOD-2,MOD);piv[q]={j:(c*inv)%MOD for j,c in x.items()};chosen.append(i);break
   for j,c in piv[q].items():
    a=(x.get(j,0)-v*c)%MOD
    if a:x[j]=a
    else:x.pop(j,None)
 B=[eq[i].copy() for i in chosen]
 def mask(row):return sum(1<<j for j,v in row.items() if v&1)
 def dep(B):
  piv={}
  for i,row in enumerate(B):
   x=mask(row);comb=1<<i
   while x:
    q=x.bit_length()-1
    if q not in piv:piv[q]=(x,comb);break
    a,b=piv[q];x^=a;comb^=b
   if not x:return comb,len(piv)
  return 0,len(piv)
 _,initial_mod2_lower=dep(B) # rank of first dependencies only, actual separate below
 def rank2(rows):
  piv={}
  for row in rows:
   x=mask(row)
   while x:
    p=x.bit_length()-1
    if p not in piv:piv[p]=x;break
    x^=piv[p]
  return len(piv)
 ir=rank2(B);trace=[];cap=''
 for step in range(DIV_CAP+1):
  comb,r=dep(B)
  if not comb:break
  if step==DIV_CAP:cap='division-cap';break
  ids=[];z=comb
  while z:
   q=z&-z;ids.append(q.bit_length()-1);z^=q
  total={}
  for i in ids:
   for j,v in B[i].items():total[j]=total.get(j,0)+v
  assert all(v%2==0 for v in total.values())
  new={j:v//2 for j,v in total.items() if v}
  if any(abs(v).bit_length()>BIT_CAP for v in new.values()):cap='bit-cap';break
  replace=ids[-1];B[replace]=new;trace.append([replace,ids])
 pins=[]
 for row in B:
  a=0;rhs=row.get(m,0)&1
  for j,v in row.items():
   if j<m and v&1:a^=gset[j]>>1;rhs^=(gset[j]^1)&1
  if a or rhs:pins.append((a,rhs))
 return pins,{'equations':len(eq),'mod65521_independent_lower':len(chosen),'initial_basis_mod2rank':ir,'final_basis_mod2rank':rank2(B),'basis_2saturated':not cap,'cap':cap,'divisions':len(trace),'chosen_hash':sha(chosen),'division_hash':sha(trace),'first_divisions':trace[:3],'new_nontrivial_equations':len(pins),'pin_hash':sha([(hex(a),b) for a,b in pins])}
def add_pins(norm,off,pins):
 E=[];bad=False
 for a,b in pins:
  for p,row,rhs in E:
   if (a>>p)&1:a^=row;b^=rhs
  if not a:
   if b:bad=True;break
   continue
  p=a.bit_length()-1;E.append((p,a,b))
 if bad:return norm,off,len(E),True
 norm=norm[:];off=off[:]
 for p,a,b in E:
  for i,x in enumerate(norm):
   if (x>>p)&1:norm[i]=x^a;off[i]^=b
 return norm,off,len(E),False
chart_check(norm,off);results=[];print('INITIAL',json.dumps(components(norm,off),separators=(',',':')),flush=True)
for run in range(RECHART_ROUNDS):
 t0=time.monotonic();gset,types,freq,orig,pos,bs=bank(norm,off);print('BANK',run,json.dumps(bs,separators=(',',':')),flush=True)
 if pos is None:break
 pins,ss=sat(gset,pos);print('SATURATION',run,json.dumps(ss,separators=(',',':')),flush=True)
 norm2,off2,gain,bad=add_pins(norm,off,pins);print('PINS',run,gain,'contradiction',bad,'elapsed',round(time.monotonic()-t0,3),flush=True)
 results.append([bs,ss,gain,bad])
 if bad:break
 norm,off=norm2,off2;chart_check(norm,off)
 print('POST',run,json.dumps(components(norm,off),separators=(',',':')),flush=True)
 if not gain:break
print('RESULT_SHA',sha(results), 'raw_SHA',hashlib.sha256(raw_bytes).hexdigest(),flush=True)
