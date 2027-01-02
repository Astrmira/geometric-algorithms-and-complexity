#!/usr/bin/env python3
"""Exact symbolic finite mask cover of partial-middle outer branch, checked by accepted-word traversal + exact count (no 2^32 scan)."""
import pathlib,json,hashlib,sys,collections,gzip
import central_h3_reduced_rank as G
P={p:i+1 for i,p in enumerate(G.pts)};H=lambda b:hashlib.sha256(b).hexdigest();stem=sys.argv[1];O=int(sys.argv[2]);front=pathlib.Path(sys.argv[3]);assert not(O&~sum(1<<q for q in G.E));raw=(gzip.open(front,'rb').read() if front.suffix=='.gz' else front.read_bytes());M=int(sys.argv[4]) if len(sys.argv)>4 else None;rows=[tuple(map(int,l.split()[1:])) for l in raw.splitlines() if l.startswith(b'case ')];slots=[('S',q) for q in G.S]+[('V',q) for q in G.V]+[('Z',q) for q in G.D]+[('M',q) for q in G.D];L=len(slots);assert L==32
def code(r):a,b,z,m,o=r;D={'S':a,'V':b,'Z':z,'M':m};return sum(1<<j for j,(k,q) in enumerate(slots) if D[k]>>q&1)
selected=[r for r in rows if r[-1]==O and (M is None or r[-2]==M)];allowed=sorted({code(r) for r in selected});assert allowed and len(allowed)==len(selected);order=sorted(range(L),key=lambda j:(abs(sum(x>>j&1 for x in allowed)*2-len(allowed)),j));pos={j:i for i,j in enumerate(order)};nodes={};rev={}
def node(d,A):
 if not A:return False
 if d==L:return True
 j=order[d];lo=node(d+1,[x for x in A if not(x>>j&1)]);hi=node(d+1,[x for x in A if x>>j&1]);
 if lo==hi:return lo
 k=(j,lo,hi)
 if k not in nodes:q=len(nodes)+2;nodes[k]=q;rev[q]=k
 return nodes[k]
root=node(0,allowed)
def ev(x):
 q=root
 while not isinstance(q,bool):
  j,l,h=rev[q];q=h if x>>j&1 else l
 return q
import functools
@functools.cache
def count(q,d):
 if isinstance(q,bool):return (1<<(L-d)) if q else 0
 j,l,h=rev[q];k=pos[j];assert k>=d;return (1<<(k-d))*(count(l,k+1)+count(h,k+1))
assert all(ev(x) for x in allowed) and count(root,0)==len(allowed)
base=pathlib.Path(stem+'.cnf');b=base.read_bytes();meta0=json.load(open(stem+'.json'));assert H(b)==meta0['sha256'];head,body=b.split(b'\n',1);nv,nc=map(int,head.split()[2:]);F=[]
def neg(x):return not x if isinstance(x,bool) else -x
def add(C):
 if any(x is True for x in C):return
 q=tuple(sorted(set(x for x in C if x is not False)))
 if any(-x in q for x in q):return
 F.append(q)
for q in G.E:add([P['W',q] if O>>q&1 else -P['W',q]])
Gate=[]
for k,q in slots:
 if k=='Z':Gate.append(P['W',q]);continue
 if k=='M':Gate.append(P['M',q]);continue
 nv+=1;z=nv;Gate.append(z);x=P[k,q];y=P['W',q];add([-z,x,y]);add([z,-x]);add([z,-y])
V={False:False,True:True}
for q in sorted(rev):
 j,l,h=rev[q];g=Gate[j];nv+=1;z=nv;V[q]=z;lo=V[l];hi=V[h];add([-g,neg(hi),z]);add([-g,hi,-z]);add([g,neg(lo),z]);add([g,lo,-z])
add([V[root]])
name=f'{stem}-O{O}'+('' if M is None else f'-M{M}')+'-bdd';p=pathlib.Path(name+'.cnf');p.write_bytes(f'p cnf {nv} {nc+len(F)}\n'.encode()+body+b''.join((' '.join(map(str,c))+' 0\n').encode() for c in F));meta=dict(O=O,M=M,frontier=str(front),frontier_sha=H(raw),accepted_count=len(allowed),symbolic_count=count(root,0),slots=slots,order=order,nodes=len(nodes),clauses=len(F),cnf_size=p.stat().st_size,cnf_sha=H(p.read_bytes()));pathlib.Path(name+'.json').write_text(json.dumps(meta,indent=2));print(meta,flush=True)
