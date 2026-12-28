import itertools,json
sources=[[(0,1,2),(0,3,4),(0,5,6)],[(0,1,2),(0,3,4),(0,5,6),(1,3,5),(1,4,6),(2,3,6),(2,4,5)]]
out=[]
for clauses in sources:
 edges={tuple(sorted(e)) for c in clauses for e in itertools.combinations(c,2)}
 P=[s for s in range(256) if all((i,j) in edges for i,j in itertools.combinations([i for i in range(8) if s>>i&1],2))]
 src=[a for a in range(256) if all(sum(a>>i&1 for i in c)==1 for c in clauses)]
 bank=[a for a in range(256) if all((a&s).bit_count()<=1 for s in P)]
 ext=[a for a in bank if all(sum(a>>i&1 for i in c)==1 for c in clauses)]
 assert src==ext
 out.append(dict(clauses=clauses,clique_menu=len(P),zero_offset_bank=len(bank),source_with_dummy=len(src),extensions=len(ext)))
print(json.dumps(out,indent=2))
