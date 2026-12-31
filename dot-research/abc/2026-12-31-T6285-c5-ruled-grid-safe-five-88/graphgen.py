import itertools,collections,json
from pathlib import Path
D=Path(__file__).resolve().parent
C=itertools.combinations;G=list(itertools.product(range(4),repeat=2));idx={a:i for i,a in enumerate(G)}
T=[I for I in C(range(16),3)if len({G[i][0]for i in I})==3 and len({G[i][1]for i in I})==3];ti={t:i for i,t in enumerate(T)};E={};W=[]
for i,j in G:
 for co in ([k for k in range(j)],list(range(j+1,4))):
  for ro in ([k for k in range(i)],list(range(i+1,4))):
   for a,b in C(sorted(co,key=lambda k:abs(k-j)),2):
    for c,d in C(sorted(ro,key=lambda k:abs(k-i)),2):
     u=tuple(sorted((idx[i,a],idx[d,j])));v=tuple(sorted((idx[i,b],idx[c,j])));L=[ti[t]for t in T if set(u)<=set(t)];R=[ti[t]for t in T if set(v)<=set(t)];assert len(L)==len(R)==4
     w={'O':idx[i,j],'cross_pairs':[list(u),list(v)]};W.append(w)
     for x,y in itertools.product(L,R):assert x!=y;E.setdefault(tuple(sorted((x,y))),w)
F=[]
for I in C(range(16),5):
 if any((G[i][0]==G[j][0]and abs(G[i][1]-G[j][1])==1)or(G[i][1]==G[j][1]and abs(G[i][0]-G[j][0])==1)for i,j in C(I,2)):continue
 a=[ti[J]for J in C(I,3)if J in ti];assert a;F.append((I,a))
S=[]
for i,j in C(range(len(F)),2):
 if all(tuple(sorted((a,b)))in E for a,b in itertools.product(F[i][1],F[j][1])):S.append((i,j))
print('T',len(T),'crosses',len(W),'conflict edges',len(E),'F5',len(F),'incompatible F pairs',len(S),'unique',sum(len(a)==1 for I,a in F))
# Verify the twenty disjoint five-pair certificate as literal data, no optimizer.
M0=json.loads((D/'matching.json').read_text());FI={I:i for i,(I,L)in enumerate(F)};M=[(FI[tuple(I)],FI[tuple(J)])for I,J in M0];assert len(M)==20 and len({i for e in M for i in e})==40
assert all(tuple(sorted(e))in set(S)for e in M)
(D/'conflicts2.json').write_text(json.dumps({'T':T,'F':F,'edges':[[a,b,w]for (a,b),w in sorted(E.items())],'incompatible_F_pairs':S,'matching':[list(x)for x in M]}))
with (D/'graph.txt').open('w')as f:
 print(len(T),len(F),len(E),file=f)
 for a,b in sorted(E):print(a,b,file=f)
 for I,L in F:print(len(L),*L,file=f)
print('twenty disjoint incompatibility certificates MATCH')
