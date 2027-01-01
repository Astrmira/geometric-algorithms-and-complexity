#!/usr/bin/env python3
"""Deterministic original generation and independent occurrence-list unit replay."""
import pathlib,json,hashlib,collections
import central_h3_reduced_rank as G
root=pathlib.Path('replay-h3-one-deficit');root.mkdir(exist_ok=True)
def emit(name,nv,C,expected):
 h=hashlib.sha256();fn=root/(name+'.cnf')
 with fn.open('wb') as f:
  s=f'p cnf {nv} {len(C)}\n'.encode();f.write(s);h.update(s)
  for c in C:
   s=(' '.join(map(str,c))+(' ' if c else '')+'0\n').encode();f.write(s);h.update(s)
 assert h.hexdigest()==expected,(name,h.hexdigest(),expected)
 print('CNF MATCH',name,nv,len(C),h.hexdigest(),flush=True)
nv,C,_,_,P=G.generate(False,0,6)
M=json.load(open('central-h3-reduced-0-6-light.json'));assert (nv,len(C))==(M['vars'],M['clauses'])
emit('base',nv,C,M['sha'])
cases=json.load(open('central-h3-one-deficit-cases.json'))['reps']
M=json.load(open('central-h3-one-deficit-results.json'));assert len(cases)==len(M)==6
orig=len(C);occ=collections.defaultdict(list)
for ci,c in enumerate(C):
 assert len(set(c))==len(c) and all(-l not in c for l in c)
 for l in c:occ[l].append(ci)
for i,(row,m) in enumerate(zip(cases,M)):
 assert m['id']==i and row==m['case'] and not m['sat']
 A,B,Z,MM,WW=map(set,(row[k] for k in ('A','B','Z','M','W')))
 Q=[]
 for d in G.E:Q.append((P['W',d] if d in WW else -P['W',d],))
 for d in G.D:Q.append((P['W',d] if d in Z else -P['W',d],));Q.append((P['M',d] if d in MM else -P['M',d],))
 for side,types,occupied in [('S',G.S,A),('V',G.V,B)]:
  for d in types:
   if d not in occupied:Q.extend([(-P[side,d],),(-P['W',d],)])
   else:Q.append((P[side,d],P['W',d]))
 assert [list(c) for c in Q]==m['restrictions']
 for c in Q:
  ci=len(C);C.append(c)
  for l in c:occ[l].append(ci)
 name=f'central-h3-one-deficit-{i}';units=json.load(open(name+'.units.json'))
 assert len(units)==m['units']
 A=[0]*(nv+1);sat=bytearray(len(C));rem=list(map(len,C));front={c[0] for c in C if len(c)==1};assert all(rem)
 for j,l in enumerate(units):
  assert 1<=abs(l)<=nv and not A[abs(l)] and l in front,(i,j,l)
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
 assert len(R)==m['clauses'] and nv==m['vars']
 emit(name,nv,R,m['sha'])
 print('BCP MATCH',i,len(units),len(R),flush=True)
 for ci in range(len(C)-1,orig-1,-1):
  for l in C[ci]:assert occ[l].pop()==ci
 del C[orig:]
print('SIX H3 ONE-DEFICIT REDUCTIONS VERIFIED',flush=True)
