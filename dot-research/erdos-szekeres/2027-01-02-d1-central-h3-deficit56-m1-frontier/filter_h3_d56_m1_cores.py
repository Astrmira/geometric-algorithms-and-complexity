#!/usr/bin/env python3
import json,pathlib,hashlib,sys
import central_h3_reduced_rank as G
P={p:i+1 for i,p in enumerate(G.pts)}
def restrict(r):
 A,B,Z,M,O=r;Q=[]
 for i in G.E:Q.append((P['W',i] if O>>i&1 else -P['W',i],))
 for i in G.D:
  Q.append((P['W',i] if Z>>i&1 else -P['W',i],));Q.append((P['M',i] if M>>i&1 else -P['M',i],))
 for k,types,occupied in [('S',G.S,A),('V',G.V,B)]:
  for i in types:
   if occupied>>i&1:Q.append((P[k,i],P['W',i]))
   else:Q.extend([(-P[k,i],),(-P['W',i],)])
 return set(map(lambda c:tuple(sorted(c)),Q))
tr={i:G.T.index(sum(1<<(3*(z%3)+z//3) for z in range(9) if t>>z&1)) for i,t in enumerate(G.T)}
def trans(m):return sum(1<<tr[i] for i in range(20) if m>>i&1)
def swap(r):A,B,Z,M,O=r;return trans(B),trans(A),trans(Z),trans(M),trans(O)
d=int(sys.argv[1]);assert d in (5,6)
A=[tuple(map(int,l.split()[1:])) for l in open(f'central-h3-deficit{d}-m1-final.out') if l.startswith('case ')]
assert A and len(set(A))==len(A) and set(A)=={swap(r) for r in A}
assert all(r[3].bit_count()==d and r[4].bit_count()==1 and 20-r[0].bit_count()-r[1].bit_count()+r[2].bit_count()==d for r in A)
C=[]
for f in ['h3-d3-compact-cores-0-50.json','h3-cross-deficit-cores-final300.json','h3-d4-adaptive-cores-first50.json','h3-d4-m0-cores.json','h3-d5-m0-cores.json']:
 for a in json.load(open(f)):
  assert 'status' not in a or a['status'] in ('UNSAT','BCP')
  C.append(set(map(lambda c:tuple(sorted(c)),a['qcore'])))
assert len(C)==441
B=[]
for r in A:
 p,q=restrict(r),restrict(swap(r))
 if not any(c<=p or c<=q for c in C):B.append(r)
assert set(B)=={swap(r) for r in B}
p=pathlib.Path(f'central-h3-deficit{d}-m1-core-residual.out');p.write_text(''.join('case '+' '.join(map(str,r))+'\n' for r in B))
print('PASS exact',len(A),'residual',len(B),'mirrors',sum(r<=swap(r) for r in B),hashlib.sha256(p.read_bytes()).hexdigest())
