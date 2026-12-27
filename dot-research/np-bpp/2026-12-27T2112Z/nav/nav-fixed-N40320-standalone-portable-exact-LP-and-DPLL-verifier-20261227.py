"""Standalone read-only verifier for the fixed N40320 raw-only archive.
Usage: python verify.py /path/to/directory/containing/manifest/chunks/certificates
All input bytes decoded in memory. No SciPy/SAT package, no source or witness.
"""
import json,struct,hashlib,collections,itertools,time,math,sys,pathlib,base64,zlib
from fractions import Fraction as Fr
folder=pathlib.Path(sys.argv[1])
def locate(name):
 p=folder/name
 if p.is_file():return p
 hits=list(folder.rglob(name))
 assert len(hits)==1, (name,hits)
 return hits[0]
def readjson(name):return json.loads(locate(name).read_text())
def H(b):return hashlib.sha256(b).hexdigest()
def decode_entry(meta):
 parts=[]
 for e in meta['entries']:
  s=locate(e['name']).read_text().strip().encode()
  assert len(s)==e['chars'] and H(s)==e['sha256']
  parts.append(s)
 s=b''.join(parts);assert len(s)==meta['base64_chars']
 zb=base64.b64decode(s,validate=True);assert len(zb)==meta['zlib_bytes'] and H(zb)==meta['zlib_sha256']
 b=zlib.decompress(zb);assert len(b)==meta['bytes'] and H(b)==meta['sha256'];return b
mf=readjson('nav-fixed-N40320-portable-raw-and-raw-derived-chart-manifest-20261227.json')
files={e['stem']:decode_entry(e) for e in mf['files']}
raw_bytes=files['raw-original'];raw=json.loads(raw_bytes);N=raw['N'];R=raw['rows'];A=json.loads(files['raw-derived-alias']);b=files['raw-derived-dictionary']
assert H(raw_bytes)=='245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e'
M,P=struct.unpack('<II',b[:8]);D=A['dim'];F=[int.from_bytes(b[8+i*P*8:8+(i+1)*P*8],'little') for i in range(M)]
norm=[F[c] if c>=0 else 0 for c,o in A['read']];off=[1]*N
assert len(R)==N and len(norm)==N and len(A['read'])==N and len({tuple(sorted(r)) for r in R})==N
assert len(b)==8+M*P*8 and M==A['classes'] and len(set(F))==M and 0 not in F
deg=[0]*N;adj=[[] for _ in range(N)]
for i,row in enumerate(R):
 assert len(row)==len(set(row))==3 and all(0<=v<N for v in row)
 for v in row:deg[v]+=1;adj[v].append(i)
 assert norm[row[0]]^norm[row[1]]^norm[row[2]]==0
 assert A['read'][row[0]][1]^A['read'][row[1]][1]^A['read'][row[2]][1]==1
assert all(x==3 for x in deg)
seen={0};q=[0]
for x in q:
 for y in ([N+v for v in R[x]] if x<N else adj[x-N]):
  if y not in seen:seen.add(y);q.append(y)
assert len(seen)==2*N
def rk(xs):
 p={}
 for x in xs:
  while x:
   k=x.bit_length()-1
   if k in p:x^=p[k]
   else:p[k]=x;break
 return len(p)
# Independent exact binary rank directly on actual original rows, not prior rank assertion.
actual_rank=rk((1<<r[0])^(1<<r[1])^(1<<r[2]) for r in R)
assert actual_rank==A['rank']==N-D and rk(norm)==D
print('raw chart complete',N,actual_rank,D,flush=True)
PAIR_CAP=2_000_000;TRADE_CAP=5_000_000;TRADE_ROUNDS=2;DIV_CAP=1000;BIT_CAP=128;MOD=65521;RECHART_ROUNDS=2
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

def candidate_data(norm,off):
 g=[(a<<1)|(o^1) for a,o in zip(norm,off)];gs=sorted(set(g));idx={v:i for i,v in enumerate(gs)};typ=[idx[x] for x in g]
 freq=collections.Counter(typ);orig=collections.Counter(tuple(sorted(typ[v] for v in row)) for row in R)
 C=[]
 for i,x in enumerate(gs):
  for j in range(i,len(gs)):
   k=idx.get(x^gs[j])
   if k is not None and k>=j:C.append((i,j,k))
 C=sorted(C);assert set(orig)<=set(C);return gs,freq,orig,C
def verify_full_support(name,norm,off):
 cert=readjson('nav-fixed-N40320-full-positive-support-LP-'+name+'-exact-rational-certificates-20261227.json')
 gs,freq,orig,C=candidate_data(norm,off);ci={t:i for i,t in enumerate(C)};n=[freq[i] for i in range(len(gs))]
 assert cert['types']==len(gs) and cert['candidates']==len(C)
 assert sha([hex(g) for g in gs])==cert['gs_hash'] and sha(C)==cert['candidate_hash'] and sha(n)==cert['count_hash']
 pos={ci[t] for t in orig};assert len(pos)==cert['initial_positive']
 complete=False
 for c in cert['exact_certificates']:
  if c['kind']=='primal':
   x={j:Fr(p,q) for j,p,q in c['entries']};assert len(x)==len(c['entries']) and all(0<=j<len(C) and w>0 for j,w in x.items())
   sums=[Fr(0)]*len(gs)
   for j,w in x.items():
    for i in C[j]:sums[i]+=w
   assert sums==n;pos.update(x)
  elif c['kind']=='dual-zero':
   y={i:Fr(p,q) for i,p,q in c['entries']};assert len(y)==len(c['entries']) and all(0<=i<len(gs) for i in y)
   assert sum(n[i]*v for i,v in y.items())==0
   assert all(sum(y.get(i,0) for i in T)>=int(j not in pos) for j,T in enumerate(C))
   complete=True
  else:raise ValueError(c['kind'])
 assert complete or len(pos)==len(C)
 assert len(pos)==cert['positive_lower'] and sha(sorted(pos))==cert['support_hash']
 pins,ss=sat(gs,{C[j] for j in pos})
 for key in ['chosen_hash','division_hash','pin_hash','equations','mod65521_independent_lower','divisions','initial_basis_mod2rank','final_basis_mod2rank']:
  assert ss[key]==cert['saturation'][key]
 norm2,off2,gain,bad=add_pins(norm,off,pins);assert gain==cert['pin_gain'] and bad==cert['contradiction'] and not bad
 chart_check(norm2,off2);assert components(norm2,off2)==cert['post_components']
 print(name,'complete exact retile support',len(pos),'/',len(C),'pins',gain,flush=True)
 return norm2,off2
norm,off=verify_full_support('original',norm,off);norm,off=verify_full_support('post-original-lattice',norm,off)
def decomp(norm):
 forms=sorted(set(norm)-{0});piv={};basis=[];reps={0:0}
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
 for a,rep in reps.items():
  if not rep:continue
  q=(rep&-rep).bit_length()-1;z=rep
  while z:
   bit=z&-z;j=bit.bit_length()-1
   u,v=find(q),find(j)
   if u!=v:par[v]=u
   z^=bit
 out={}
 for i in range(len(basis)):out.setdefault(find(i),{'bits':[],'materials':[],'rows':[]})['bits'].append(i)
 ci={}
 for a,rep in reps.items():
  if rep:ci[a]=find((rep&-rep).bit_length()-1)
 for v,a in enumerate(norm):
  if a:out[ci[a]]['materials'].append(v)
 const=[]
 for r,row in enumerate(R):
  ids={ci[norm[v]] for v in row if norm[v]}
  assert len(ids)<=1
  if ids:out[next(iter(ids))]['rows'].append(r)
  else:const.append(r)
 return basis,reps,out,const

basis,reps,comps,const=decomp(norm);assert len(comps)==97 and all(sum(off[v] for v in R[r])==1 for r in const)
giant=max(comps,key=lambda j:len(comps[j]['bits']));assert len(comps[giant]['bits'])==115
metadata=readjson('nav-fixed-N40320-post-lattice-CNF-provenance-mapping-small-tables-manifest-20261227.json')
art=json.loads(decode_entry(metadata))
assert sha(sorted(const))==art['fixed_constant_rows_hash']
small_selected={}
small=[]
for j,c in comps.items():
 if j==giant:continue
 bits=c['bits'];table={i:k for k,i in enumerate(bits)}
 def val(v,z):
  r=reps[norm[v]];xi=off[v]
  while r:
   q=r&-r;xi^=(z>>table[q.bit_length()-1])&1;r^=q
  return xi
 tab=[]
 for z in range(1<<len(bits)):
  qq=sum(sum(val(v,z) for v in R[r])!=1 for r in c['rows']);w=sum(val(v,z) for v in c['materials']);tab.append([z,qq,w])
 best=min(tab,key=lambda a:(a[1],a[2],a[0]));assert best[1]==0
 for v in c['materials']:small_selected[v]=val(v,best[0])
 small.append({'basis_normals':[hex(basis[i]) for i in bits], 'dim':len(bits),'M':len(c['materials']),'R':len(c['rows']),'material_hash':sha(sorted(c['materials'])),'row_hash':sha(sorted(c['rows'])),'truth_table_z_Q_W':tab,'chosen':best})
assert small==art['small'] and sha(small)==metadata['small_truth_hash']
assert sha(sorted(small_selected.items()))==art['small_selected_hash']
print('small actual components exact',len(small),'constant-only exact',len(const),flush=True)
g=comps[giant];roots=sorted({norm[v] for v in g['materials']});ri={a:i+1 for i,a in enumerate(roots)}
clauses=set();prov={}
for r in g['rows']:
 row=R[r];ids=sorted({ri[norm[v]] for v in row if norm[v]});ind={x:i for i,x in enumerate(ids)}
 for z in range(1<<len(ids)):
  cnt=sum(off[v]^(((z>>ind[ri[norm[v]]])&1) if norm[v] else 0) for v in row)
  if cnt!=1:
   cl=tuple(-x if ((z>>ind[x])&1) else x for x in ids);clauses.add(cl);prov.setdefault(cl,[r,z])
C=tuple(sorted(clauses,key=lambda c:(len(c),c)))
gh={'root_normals':[hex(a) for a in roots],
 'clauses_with_actual_provenance':[[list(c),prov[c][0],prov[c][1]] for c in C],
 'physical_giant_readouts':[[v,ri[norm[v]],off[v]] for v in sorted(g['materials'])],
 'physical_giant_rows':sorted(g['rows']),
 'cnf_hash':sha(C),'prov_hash':sha(sorted([list(c)+v for c,v in prov.items()]))}
assert gh==art['giant'] and sha(gh['root_normals'])==metadata['giant_root_hash']
cert=readjson('nav-fixed-N40320-post-lattice-giant-actual-root-DPLL-refutation-20261227.json')
proof=cert['proof'];assert sha(proof)==cert['proof_hash']
# Explicit separate set-based proof checker, all unit claims verified from current clauses.
def assign(clauses,lit):
 return {c.difference({-lit}) for c in clauses if lit not in c}
def verify(C,p):
 C=set(C);tag,uls=p[:2]
 for l in uls:
  assert frozenset([l]) in C
  C=assign(C,l)
 if tag=='C':assert frozenset() in C;return 1
 assert tag=='B' and len(p)==5 and C and frozenset() not in C
 l=p[2];assert any(l in c or -l in c for c in C)
 return 1+verify(assign(C,l),p[3])+verify(assign(C,-l),p[4])
n=verify({frozenset(c) for c in C},proof);assert n==cert['verified_nodes']==133
print('ACTUAL GIANT CNF EXACT UNSAT',len(roots),'roots',len(C),'clauses; verified refutation nodes',n,flush=True)
print('Conclusion: original physical exact NO only; no fixed positive gap lower bound.',flush=True)
