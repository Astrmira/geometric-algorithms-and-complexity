#!/usr/bin/env python3
"""Exact symbolic accepted-mask table for a fixed two-outer full-middle branch.
Only prior complete necessary census used; no claim of physical realization."""
import pathlib,json,hashlib,sys,itertools,collections
import central_h3_reduced_rank as G
P={p:i+1 for i,p in enumerate(G.pts)};H=lambda b:hashlib.sha256(b).hexdigest();o=int(sys.argv[1]);assert o.bit_count()==2 and not(o&~sum(1<<q for q in G.E))
front=pathlib.Path(sys.argv[2] if len(sys.argv)>2 else 'central-h3-deficit7-m2-ninesource-first17-projected-residual.out');raw=front.read_bytes();rows=[tuple(map(int,l.split()[1:])) for l in raw.splitlines() if l.startswith(b'case ')];assert all(z==0 and m==183 and O.bit_count()==2 and a.bit_count()+b.bit_count()==13 for a,b,z,m,O in rows)
slots=[('S',q) for q in G.S]+[('V',q) for q in G.V]
def code(r):a,b,*_=r;return sum(1<<j for j,(k,q) in enumerate(slots) if ((a if k=='S' else b)>>q)&1)
allowed=sorted(set(code(r) for r in rows if r[-1]==o));assert allowed
# Deterministic BDD variable order: prioritize balanced split on total
# accepted set, tie stable original slot ordering.
order=sorted(range(20),key=lambda j:(abs(sum(x>>j&1 for x in allowed)*2-len(allowed)),j));nodes={};rev={}
def node(depth,A):
 if not A:return False
 if depth==20:return True
 j=order[depth];lo=node(depth+1,[x for x in A if not(x>>j&1)]);hi=node(depth+1,[x for x in A if x>>j&1]);
 if lo==hi:return lo
 k=(j,lo,hi)
 if k not in nodes:
  # IDs 2,... distinct from boolean constants.
  q=len(nodes)+2;nodes[k]=q;rev[q]=k
 return nodes[k]
root=node(0,allowed)
def ev(x):
 q=root
 while not isinstance(q,bool):
  j,l,h=rev[q];q=h if x>>j&1 else l
 return q
A=set(allowed);assert all(ev(x)==(x in A) for x in range(1<<20))
base=pathlib.Path('central-h3-full-middle-m2-cones.cnf');raw=base.read_bytes();assert H(raw)=='00dd15cd8081eb878c1cc3b7310e6b95c550c2f65b8fdf5615a8efb3aa760ef4';header,body=raw.split(b'\n',1);_,_,nv,nc=header.split();nv=int(nv);nc=int(nc);F=[]
def neg(x):return not x if isinstance(x,bool) else -x
def add(C):
 if any(x is True for x in C):return
 q=tuple(sorted(set(x for x in C if x is not False)))
 if any(-x in q for x in q):return
 F.append(q)
# Exact outer mask, selected full-middle pattern.

for q in G.E:add([P['W',q] if o>>q&1 else -P['W',q]])
Gates=[]
for k,q in slots:
 nv+=1;z=nv;Gates.append(z);x=P[k,q];y=P['W',q];add([-z,x,y]);add([z,-x]);add([z,-y])
V={False:False,True:True}
for q in sorted(rev):
 j,l,h=rev[q];g=Gates[j];nv+=1;z=nv;V[q]=z;lo=V[l];hi=V[h]
 add([-g,neg(hi),z]);add([-g,hi,-z]);add([g,neg(lo),z]);add([g,lo,-z])
add([V[root]])
name=f'h3-d7m2-O{o}-cone-bdd';p=pathlib.Path(name+'.cnf');p.write_bytes(f'p cnf {nv} {nc+len(F)}\n'.encode()+body+b''.join((' '.join(map(str,c))+' 0\n').encode() for c in F));meta=dict(O=o,frontier=str(front),accepted_count=len(allowed),order=order,nodes=len(nodes),clauses=len(F),cnf_size=p.stat().st_size,cnf_sha=H(p.read_bytes()));pathlib.Path(name+'.json').write_text(json.dumps(meta,indent=2));print(meta,flush=True)
