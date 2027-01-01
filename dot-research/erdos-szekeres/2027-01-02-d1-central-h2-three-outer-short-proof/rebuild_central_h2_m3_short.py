#!/usr/bin/env python3
"""No SAT solver runs. Regenerate exact formulas, verify six BCP reductions."""
import pathlib,json,hashlib,collections
import central_h2_global_rank as G
import central_h2_optional_rank as L
root=pathlib.Path('replay-h2-m3');root.mkdir(exist_ok=True)
def emit(name,nv,C,expected):
 h=hashlib.sha256()
 fn=root/(name+'.cnf')
 with fn.open('wb') as f:
  s=f'p cnf {nv} {len(C)}\n'.encode();f.write(s);h.update(s)
  for c in C:
   s=(' '.join(map(str,c))+(' ' if c else '')+'0\n').encode();f.write(s);h.update(s)
 assert h.hexdigest()==expected,(name,h.hexdigest(),expected)
 print('CNF MATCH',name,nv,len(C),h.hexdigest(),flush=True)
 return fn
# Prior v4 necessary screen restricted to actual 21-point m3 cases.
cats=[tuple(map(int,l.split()[1:])) for l in open('central_m3_categories.out') if l.startswith('cat ')]
assert len(cats)==285 and len(set(cats))==285
assert sum(x[4] for x in cats)==21260
assert sorted(cats)==cats
M=json.load(open('central-h2-m3cats-result.json'));res=M['residualIds'];rc=list(map(tuple,M['residualCats']));ec=list(map(tuple,M['excludedCats']))
assert len(res)==6 and len(set(res))==6 and rc==[cats[j] for j in res]
assert ec==[c for i,c in enumerate(cats) if i not in res]
# Exact optional selectors embody presence mask of each category.
nv,C,_,_,P=L.generate(True,3,3);sel=[]
for m,z,ds,dv,count in cats:
 assert m.bit_count()==3 and m&~sum(1<<i for i in G.E)==0
 assert z&~sum(1<<i for i in G.D)==0
 assert ds&~sum(1<<i for i in G.S)==0 and dv&~sum(1<<i for i in G.V)==0
 assert m.bit_count()-z.bit_count()-ds.bit_count()-dv.bit_count()==1
 assert not(z&(ds|dv))
 mask=[]
 nv+=1;sel.append(nv)
 for p in L.pts:
  kind,i=p
  yes=(m>>i&1) if kind=='W' else (z>>i&1) if kind=='I' else not ((ds if kind=='S' else dv)>>i&1 or z>>i&1)
  mask.append(bool(yes));C.append((-nv,P[p] if yes else -P[p]))
 assert sum(mask)==21
C.append(tuple(sel));C.extend((-sel[j],) for j in res)
assert(nv,len(C))==(M['vars'],M['clauses']);emit('central-h2-m3cats-full',nv,C,M['sha'])
# All six remaining projected masks, lifted back to actual 40-slot labels.
M=json.load(open('central-h2-m3res-global.json'));assert list(map(tuple,M['cats']))==rc
nv,C,_,_,P=G.generate(False,3,3);sel=[]
for m,z,ds,dv,count in rc:
 nv+=1;sel.append(nv)
 for i in G.E:C.append((-nv,P['W',i] if m>>i&1 else -P['W',i]))
 for i in G.D:C.append((-nv,P['W',i] if z>>i&1 else -P['W',i]))
 for K,T,miss in [('S',G.S,ds),('V',G.V,dv)]:
  for i in T:
   if miss>>i&1:C.extend([(-nv,-P[K,i]),(-nv,-P['W',i])])
   else:C.append((-nv,P[K,i],P['W',i]))
C.append(tuple(sel));assert (nv,len(C))==(M['vars'],M['clauses'])
emit('central-h2-m3res-global',nv,C,M['sha'])
# Independent occurrence-list BCP replay of the provided unit records. This
# is deliberately not the repeated-scan reduction used in discovery.
occ=collections.defaultdict(list)
for ci,c in enumerate(C):
 assert len(set(c))==len(c) and all(-l not in c for l in c)
 for l in c:occ[l].append(ci)
M=json.load(open('central-h2-m3split.json'))
assert len(M)==6
for i,(selector,row) in enumerate(zip(sel,M)):
 name=f'central-h2-m3split-{i}'
 units=json.load(open(name+'.units.json'))
 assert row['id']==i and row['selector']==selector and len(units)==row['units'] and units[0]==selector
 A=[0]*(nv+1);sat=bytearray(len(C));rem=list(map(len,C));front={c[0] for c in C if len(c)==1}
 assert all(rem)
 for j,l in enumerate(units):
  assert 1<=abs(l)<=nv and not A[abs(l)] and (j==0 or l in front),(i,j,l)
  A[abs(l)]=1 if l>0 else -1
  for ci in occ[l]:sat[ci]=1
  for ci in occ[-l]:
   if sat[ci]:continue
   rem[ci]-=1;assert rem[ci]>=1
   if rem[ci]==1:
    q=[r for r in C[ci] if not A[abs(r)]]
    assert len(q)==1
    front.add(q[0])
 R=[]
 for c in C:
  if any(A[abs(l)]*(1 if l>0 else -1)>0 for l in c):continue
  z=tuple(l for l in c if not A[abs(l)]);assert len(z)>=2;R.append(z)
 assert len(R)==row['clauses'] and nv==row['vars']
 emit(name,nv,R,row['sha'])
 print('BCP MATCH',i,len(units),len(R),flush=True)
print('SIX SELECTOR REDUCTIONS VERIFIED',flush=True)
