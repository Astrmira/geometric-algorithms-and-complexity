import json,sys,itertools,hashlib
src=sys.argv[1] if len(sys.argv)>1 else 'graph_keep_release_fixed_20261228_result.json'
out=sys.argv[2] if len(sys.argv)>2 else 'graph_native_quadratic_polar_fixed_20261228_result.json'
stocks=json.load(open(src))['details']
def parity(a):return a.bit_count()&1
def basis_add(B,x,tag=0):
 for k,(v,t) in sorted(B.items(),reverse=True):
  if x>>k&1:x^=v;tag^=t
 if x:B[x.bit_length()-1]=(x,tag)
 return x,tag
def dependencies(vs):
 B={};D=[]
 for i,v in enumerate(vs):
  rem,tag=basis_add(B,v,1<<i)
  if not rem:D.append(tag)
 return B,D
def eqrank(vs):return len(dependencies(vs)[0])
def chart(rows,N):
 B={}
 for row in rows:
  x=sum(1<<a for a in row);r=1
  rem,tag=basis_add(B,x,r)
  assert rem or not tag
 free=[a for a in range(N) if a not in B]
 # pivot highest, then ascending solve
 def fill(w,inhom):
  for p,(v,c) in sorted(B.items()):
   if (c&inhom)^parity(v&w):w^=1<<p
  return w
 b=fill(0,1);K=[fill(1<<a,0) for a in free]
 return b,K
def mask_poly(rows,b,K):
 d=len(K);P=[];L=[];const=[]
 pairs=list(itertools.combinations(range(d),2))
 def q(row,x):return int(all(x>>a&1 for a in row))
 # q degree<=2 on odd chart; interpolate independently
 for row in rows:
  qb=q(row,b);l=[q(row,b^v)^qb for v in K]
  p=sum((q(row,b^K[i]^K[j])^qb^l[i]^l[j])<<t for t,(i,j) in enumerate(pairs))
  P.append(p);L.append(sum(v<<i for i,v in enumerate(l))|(qb<<d))
 return P,L,pairs
def xor_sel(vs,t):
 r=0
 for j,v in enumerate(vs):
  if t>>j&1:r^=v
 return r
def rawword(b,K,w):
 for j,k in enumerate(K):
  if w>>j&1:b^=k
 return b
details=[]
for stock in stocks:
 rows=stock['rows'];N=len(rows);rb=[sum(1<<j for j in row) for row in rows]
 b,K=chart(rows,N);d=len(K)
 P,L,pairs=mask_poly(rows,b,K)
 bp,lp=dependencies(P);br,lr=dependencies(rb)
 # common baseline: original row-left kernel + each linear defect + duplicate polar
 base=list(lr);seen={}
 for i,p in enumerate(P):
  if not p:base.append(1<<i)
  elif p in seen:base.append((1<<i)^(1<<seen[p]))
  else:seen[p]=i
 baseeq=[xor_sel(L,t) for t in base]; fulleq=[xor_sel(L,t) for t in lp]
 # verify exact bilinear polar identity for every row
 for i,r in enumerate(rb):
  exp=sum(parity(r&K[a]&K[c])<<j for j,(a,c) in enumerate(pairs))
  assert exp==P[i]
 # verify full λ affine formulas, nonzero support profiles
 for t in lp:
  deg=[sum(t>>i&1 for i,row in enumerate(rows) if a in row) for a in range(N)]
  for w in range(1<<d):
   x=rawword(b,K,w)
   count=sum(deg[a] for a in range(N) if x>>a&1)-t.bit_count()
   assert count%2==0
   assert (count//2)&1==parity(xor_sel(L,t)&(w|(1<<d)))
 # actual raw target preservation and exact polynomial values all rows
 sat=0;afterbase=0;afterfull=0
 for w in range(1<<d):
  x=rawword(b,K,w);assert all(parity(x&r)==1 for r in rb)
  qq=[int((x&r)==r) for r in rb];mons=sum(((w>>a&1)&(w>>c&1))<<j for j,(a,c) in enumerate(pairs))
  assert all(q==parity(p&mons)^parity(l&(w|(1<<d))) for p,l,q in zip(P,L,qq))
  bb=all(not parity(v&(w|(1<<d))) for v in baseeq)
  ff=all(not parity(v&(w|(1<<d))) for v in fulleq)
  afterbase+=bb;afterfull+=ff
  if not any(qq):sat+=1;assert bb and ff
 assert sat==sum(all((x&r).bit_count()==1 for r in rb) for x in range(1<<N))
 baseB=dependencies(baseeq)[0];new=[]
 for t in lp:
  v=xor_sel(L,t);rem,tag=basis_add(baseB,v)
  if rem:
   support=xor_sel(rb,t);assert support
   new.append(dict(rowmask=t,material_support=support,coeff=v))
 details.append(dict(m=stock['m'],trial=stock['trial'],rows=rows,d=d,polar_rank=len(bp),linear_base_rank=eqrank(baseeq),linear_full_rank=eqrank(fulleq),base_states=afterbase,full_states=afterfull,targets=sat,new=new))
result=dict(stocks=len(details),details=details,strict=sum(x['linear_full_rank']>x['linear_base_rank'] for x in details))
with open(out,'w') as f:json.dump(result,f,sort_keys=True,separators=(',',':'))
print(json.dumps(dict(stocks=len(details),strict=result['strict'],profiles=[(x['m'],x['trial'],x['d'],x['polar_rank'],x['linear_base_rank'],x['linear_full_rank'],x['base_states'],x['full_states'],x['targets'],x['new']) for x in details])))

