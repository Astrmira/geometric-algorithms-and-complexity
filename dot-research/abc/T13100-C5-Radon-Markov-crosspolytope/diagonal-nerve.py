
import sys,json,itertools as it,collections as co
d=json.loads(sys.stdin.read());P=[tuple(e) for e in d['pairs']];T=[tuple(x) for x in d['triangulation']]
F={I:{J for A in T for J in it.combinations(A,I)} for I in range(1,6)}
K=[e for e in P if e in F[2]]
interior={J for I in range(1,6) for J in F[I] if any(set(e)<=set(J) for e in P)}
nerve={tuple(i for i,e in enumerate(P) if set(e)<=set(J)) for J in interior}
nerve0={tuple(A) for I in nerve for k in range(1,len(I)+1) for A in it.combinations(I,k)}
ne={a for a in nerve0 if len(a)==2};assert len(ne)==len(K)-1
linkcounts=[]
for e in P:
 A={tuple(x for x in J if x not in e) for J in interior if set(e)<=set(J) and len(J)>2}
 fs=[sum(len(x)==k for x in A) for k in (1,2,3)];assert fs[0]-fs[1]+fs[2]==2 and fs[2]==2*fs[0]-4;linkcounts.append(fs)
n1=sum(sum(set(e)<=set(J) for e in P)==1 for J in T);n2=len(T)-n1;assert n1==8 and n2==2*(len(K)-1)
assert [len(F[k]) for k in range(1,6)]==[8,28,50,43,14]
print(json.dumps({"f_vector":[len(F[k]) for k in range(1,6)],"diagonal_graph_edges":[list(x) for x in sorted(ne)],"diagonal_graph_degrees":[sum(i in e for e in ne) for i in range(len(P))],"diagonal_links_f_vectors":linkcounts,"interior_face_count":len(interior),"one_pair_cells":n1,"two_pair_cells":n2},sort_keys=True))
