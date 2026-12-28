import itertools,json
# factor0 6-cycle, factor1 three paths, dummy length2 path
cycle=['p0','p1','p2','p5','p4','p3']; paths=[['m2','m0'],['m1','m4'],['m3','m5'],['d0','d1']]
H=14;W=4*H+1;rows=[[],[]];select=[[],[]];weights=[[],[]];missing=[[],[]]
def row(side,items,sel,w):
 i=len(rows[side]);rows[side].append(list(items));select[side].append(sel);weights[side].append(w);return i
for i,t in enumerate(cycle):row(i%2,[t,cycle[(i+1)%len(cycle)]],cycle[(i+1)%len(cycle)],W)
# desired missing endpoint shore: two A, two B. Dummy candidate B by choosing missing A.
for j,path in enumerate(paths):
 miss_side=[0,1,1,0][j]; edge_side=1-miss_side
 u,v=path
 row(edge_side,[u,v],v,1 if j==3 else W)
 row(miss_side,[u],u,1) # selected-start row
 i=row(miss_side,[v],None,1);missing[miss_side].append(i)
assert len(missing[0])==len(missing[1])==2
for j,(ia,ib) in enumerate(zip(*missing)):
 for s,i in ((0,ia),(1,ib)):rows[s][i].append('F'+str(j));select[s][i]='F'+str(j)
C=[['p'+str(i),'m'+str(i)] for i in range(6)]+[['d0','d1']]+[['F0'],['F1']];rows.append(C)
assert all(len(P)==9 for P in rows)
# assign S3 by row index; avoid dummy C/B repeated triple by swapping C S3 labels if equal
for s,P in enumerate(rows):
 for i,R in enumerate(P):R.append('S3_'+str(i))
db=next(R for R in rows[1] if 'd0' in R and 'd1' in R);dc=rows[2][6]
if db[-1]==dc[-1]:rows[2][6][-1],rows[2][0][-1]=rows[2][0][-1],rows[2][6][-1]
for P in rows:
 j=0
 for R in P:
  if len(R)==2:R.append('E'+str(j));j+=1
 assert j==2 and all(len(R)==3 for R in P)
allrows=sum(rows,[]);labels=sorted(set(sum(allrows,[])));assert len(labels)==len(allrows)==27
assert all(len(set(r))==3 for r in allrows) and len(set(tuple(sorted(r)) for r in allrows))==27
assert all(sum(t in r for r in P)==1 for t in labels for P in rows)
# merge components through S3-A edge swaps if necessary; no candidate role changes

def comps():
 adj={t:[] for t in labels};adj.update({f'R{i}':[] for i in range(27)})
 for i,R in enumerate(allrows):
  for t in R:adj[t].append(f'R{i}');adj[f'R{i}'].append(t)
 seen=set();out=[]
 for t in adj:
  if t in seen:continue
  q=[t];c={t}
  while q:
   u=q.pop()
   for v in adj[u]:
    if v not in c:c.add(v);q.append(v)
  seen|=c;out.append(c)
 return out
merges=0
while len(comps())>1:
 c,d=comps()[:2];i=next(i for i,R in enumerate(rows[0]) if 'R'+str(i) in c);j=next(j for j,R in enumerate(rows[0]) if 'R'+str(j) in d)
 a=next(k for k,t in enumerate(rows[0][i]) if t.startswith('S3_'));b=next(k for k,t in enumerate(rows[0][j]) if t.startswith('S3_'));rows[0][i][a],rows[0][j][b]=rows[0][j][b],rows[0][i][a];merges+=1
assert len(set(tuple(sorted(r)) for r in allrows))==27
assert all(sum(t.startswith('S3_') for t in r)==1 for r in allrows)
assert all(t in rows[s][i] for s in (0,1) for i,t in enumerate(select[s]))
counts={t:sum(t==z for z in sum(select,[])) for t in labels};assert all(counts[t]==1 for t in cycle+sum(paths,[])) and counts['F0']==counts['F1']==2 and all(sum(counts[t] for t in R)==2 for R in C)
edges=[(0,1),(1,2),(2,5),(5,4),(4,3),(3,0),(2,0),(1,4),(3,5)];sourceopt=min(sum(z[u]==z[v] for u,v in edges) for z in itertools.product((0,1),repeat=6));best=9999;records=[]
for bits in itertools.product((0,1),repeat=7):
 p={t:0 for t in labels};p['F0']=p['F1']=1
 for i in range(6):p['p'+str(i)]=bits[i];p['m'+str(i)]=1-bits[i]
 p['d0']=bits[6];p['d1']=1-bits[6];cnt=[sum(p[t] for t in R) for R in allrows];assert cnt[18:]==[1]*9 and sum(p.values())==9
 cost=sum(w*abs(c-1) for w,c in zip(sum(weights,[]),cnt[:18]));uncut=sum(bits[u]==bits[v] for u,v in edges)
 assert 0<=cost-W*uncut<W
 best=min(best,cost);records.append((bits,cost,uncut))
assert best//W==sourceopt
print(json.dumps(dict(source_edges=edges,source_maxcut=len(edges)-sourceopt,rows=rows,weights=weights,baseline_selected=select,merges=merges,N=27,H=H,W=W,profiles=len(records),minimum_weighted=best,minimum_uncut=sourceopt,global_exact=[t for t in labels if t.startswith('S3_')]),sort_keys=True,separators=(',',':')))
