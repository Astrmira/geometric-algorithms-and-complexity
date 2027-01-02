#!/usr/bin/env python3
"""Project verified compact selector-union contradictions onto each member.
No solver and no new geometric screen: literal proof reuse, exact subset cover."""
import json,pathlib,hashlib,collections,sys
import central_h3_reduced_rank as G
P={p:i+1 for i,p in enumerate(G.pts)};N=1042762
tr={i:G.T.index(sum(1<<(3*(z%3)+z//3) for z in range(9) if t>>z&1)) for i,t in enumerate(G.T)}
def trans(m):return sum(1<<tr[i] for i in range(20) if m>>i&1)
def swap(r):A,B,Z,M,O=r;return trans(B),trans(A),trans(Z),trans(M),trans(O)
def restrict(r):
 A,B,Z,M,O=r;Q=[]
 for i in G.E:Q.append((P['W',i] if O>>i&1 else -P['W',i],))
 for i in G.D:
  Q.append((P['W',i] if Z>>i&1 else -P['W',i],));Q.append((P['M',i] if M>>i&1 else -P['M',i],))
 for k,types,occupied in [('S',G.S,A),('V',G.V,B)]:
  for i in types:
   if occupied>>i&1:Q.append((P[k,i],P['W',i]))
   else:Q.extend([(-P[k,i],),(-P['W',i],)])
 return set(Q)
H=lambda b:hashlib.sha256(b).hexdigest();R=[]
for d in (7,):
 front=pathlib.Path('central-h3-deficit7-m2-final.out');raw=front.read_bytes();rows=[tuple(map(int,l.split()[1:])) for l in raw.splitlines() if l.startswith(b'case ') and max(int(l.split()[1]).bit_count(),int(l.split()[2]).bit_count())==10]
 cases=sorted(r for r in rows if r[0].bit_count()==10);Q=[restrict(r) for r in cases];name='h3-d7m2-fullsource-jointgroup-32';cat=json.load(open(name+'-catalogue.json'));assert cat['frontier_sha']==H(raw) and sorted(i for g in cat['groups'] for i in g)==list(range(len(cases)))
 manifest=json.load(open(name+'-compact-manifest.json'))
 for i,ids in enumerate(cat['groups']):
  p=pathlib.Path(f'{name}-{i}.compact.json');data=p.read_bytes();assert H(data)==manifest[i]['sha256'];a=json.loads(data);assert a['cases']==ids and a['id']==i
  common=sorted(set.intersection(*(Q[j] for j in ids)));assert a['common']==[list(c) for c in common]
  dep=set()
  for x,k in a['trace']:
   if k>=N:assert k<N+len(common);dep.add(common[k-N])
  for t,k,c in a['rows']:
   if t==0 and k>=N:assert k<N+len(common);dep.add(common[k-N])
  F=[None]+[(j,c) for j in ids for c in sorted(Q[j])]
  member={j:set(dep) for j in ids}
  for t,k,c in a['rows']:
   if t==1 and k!=0:
    j,c0=F[k];member[j].add(c0)
  for j in ids:
   assert member[j]<=Q[j]
   R.append(dict(d=d,group=i,member=j,qcore=sorted(member[j]),common_used=len(dep),selector_used=len(member[j]-dep)))
assert len(R)==427
# Encode restrictions as a bitset over exact clauses. All projected cores
# are validated by the parent compact proof, plus their explicit provenance.
C={};defn=[]
def norm(c):return tuple(sorted(c))
def bm(q):
 z=0
 for c in q:
  c=norm(c)
  if c not in C:C[c]=len(defn);defn.append(c)
  z|=1<<C[c]
 return z
B={}
for i,a in enumerate(R):
 q=bm(a['qcore']);B.setdefault(q,i)
mins=[]
for q in sorted(B,key=lambda t:(t.bit_count(),t)):
 if not any(q&t==t for t in mins):mins.append(q)
S=[R[B[q]] for q in mins]
assert all(any(q&t==t for t in mins) for q in B)
print('PROJECTED',len(R),'unique',len(B),'minimal',len(S),'qcore_sizes',collections.Counter(len(r['qcore']) for r in S))
# Exact coverage of original complete δ4 necessary frontier, scoped to
# m>=2 (both lower outer counts already fully independently excluded).
front=pathlib.Path('central-h3-deficit7-m2-final.out');raw=front.read_bytes();assert H(raw)=='5eda3f7926d687fb17e2446b02c35e1f760496aba4771dbb65f654c7378ab54c'
rows=[tuple(map(int,l.split()[1:])) for l in raw.splitlines() if l.startswith(b'case ')];rows=[r for r in rows if r[4].bit_count()==2]
covered=[];left=[];used=set()
for r in rows:
 q=bm(restrict(r));z=bm(restrict(swap(r)))
 k=next((k for k,t in enumerate(mins) if q&t==t or z&t==t),None)
 if k is not None:covered.append(r);used.add(k)
 else:left.append(r)
assert set(left)=={swap(r) for r in left} and set(covered)=={swap(r) for r in covered}
D=lambda T:dict(collections.Counter(r[4].bit_count() for r in T))
report=dict(projected=len(R),unique=len(B),minimal=len(S),used=len(used),raw_before=len(rows),raw_excluded=len(covered),raw_after=len(left),mirror_excluded=sum(r<=swap(r) for r in covered),mirror_after=sum(r<=swap(r) for r in left),before_by_m=D(rows),excluded_by_m=D(covered),after_by_m=D(left),mirror_after_by_m=D([r for r in left if r<=swap(r)]))
pathlib.Path('h3-d7m2-fullsource-projected-cores.json').write_text(json.dumps(R,separators=(',',':')))
pathlib.Path('h3-d7m2-fullsource-projected-minimal-cores.json').write_text(json.dumps(S,separators=(',',':')))
p=pathlib.Path('central-h3-deficit7-m2-fullsource-projected-residual.out');p.write_text(''.join('case '+' '.join(map(str,r))+'\n' for r in left));report['residual_sha']=H(p.read_bytes())
pathlib.Path('h3-d7m2-fullsource-projection-report.json').write_text(json.dumps(report,indent=2));print(json.dumps(report,indent=2))
