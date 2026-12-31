import networkx as nx,itertools,functools,json,hashlib,gzip,base64
r=8
def model(mask):
 P={(j,i) for j in range(r) for i in range(j) if j-i>=3 or (j-i==2 and mask>>i&1)}
 cover=[(j,i) for j,i in sorted(P) if not any((j,k) in P and (k,i) in P for k in range(i+1,j))]
 G=nx.Graph();G.add_nodes_from(range(2*r))
 G.add_edges_from((2*i,2*i+1) for i in range(r));G.add_edges_from((2*(i+1),2*i+1) for i in range(r-1));G.add_edges_from((2*j+1,2*i) for j,i in cover)
 return P,G
def certificate(H):
 ok,S=nx.check_planarity(H,counterexample=True)
 if ok:return None
 core=sorted(v for v in S if S.degree(v)!=2)
 assert len(core) in (5,6)
 B={v:{v} for v in core};K=nx.Graph();K.add_nodes_from(core);used=set()
 for a in core:
  for x in S[a]:
   if frozenset((a,x)) in used:continue
   u,v=a,x;mid=[]
   used.add(frozenset((u,v)))
   while v not in B:
    mid.append(v);w=next(z for z in S[v] if z!=u);u,v=v,w;used.add(frozenset((u,v)))
   assert a!=v
   K.add_edge(a,v);B[a].update(mid)
 if len(core)==5:
  assert K.number_of_edges()==10
  return {'kind':'K5','X':[sorted(B[a]) for a in core]}
 X,Y=nx.bipartite.sets(K);assert len(X)==len(Y)==3 and K.number_of_edges()==9
 return {'kind':'K33','X':[sorted(B[a]) for a in sorted(X)],'Y':[sorted(B[a]) for a in sorted(Y)]}
certs=[];good=[];summary={'patterns':0,'patternExcluded':0,'sourceTests':0,'sourceExcluded':0,'multiStocks':0,'multiExcluded':0,'goodTypes':{}}
for mask in range(64):
 P,G=model(mask);summary['patterns']+=1;c=certificate(G)
 if c:certs.append({'kind':'pattern','mask':mask,'cert':c});summary['patternExcluded']+=1
 else:good.append(mask)
assert good==[30,31,62,63],good
def poles(P,a,b,m):
 S={2*i for i in range(a) if not any((j,i) in P for j in range(a))}|{2*i+1 for i in range(b,r) if not any((i,j) in P for j in range(b,r))}
 if m:S|={2*a,2*a+1}
 return sorted(S)
for mask in good:
 P,G=model(mask);types=[]
 for a in range(r+1):
  for b in (a,a+1):
   if b>r:continue
   for m in range(1+(b>a)):
    typ=(a,b,m);S=poles(P,a,b,m);H=G.copy();H.add_node(2*r);H.add_edges_from((2*r,x) for x in S);summary['sourceTests']+=1;c=certificate(H)
    if c:certs.append({'kind':'source','mask':mask,'type':typ,'cert':c});summary['sourceExcluded']+=1
    else:types.append(typ)
 summary['goodTypes'][mask]=types
 for side in (0,1):
  T=[x for x in types if (x[1]<=2 if side==0 else x[0]>=r-2)]
  assert len(T)>0
  for counts in itertools.product(range(5),repeat=len(T)):
   S=[x for x,k in zip(T,counts) for _ in range(k)]
   if any(sum(a<=v<=b for a,b,m in S)>4 for v in range(r+1)):continue
   q=sum(m for a,b,m in S);U=tuple(i for i,(a,b,m) in enumerate(S) if not m)
   if len(U)%2 or q+len(U)//2<2:continue
   @functools.lru_cache(None)
   def match(U):
    if not U:return True
    a,b,m=S[U[0]]
    return any(max(a,S[U[j]][0])<=min(b,S[U[j]][1]) and match(U[1:j]+U[j+1:]) for j in range(1,len(U)))
   if not match(U):continue
   H=G.copy()
   for i,(a,b,m) in enumerate(S):
    H.add_node(2*r+i);H.add_edges_from((2*r+i,x) for x in poles(P,a,b,m))
    for j,(c,d,k) in enumerate(S[:i]):
     if max(a,c)<=min(b,d):H.add_edge(2*r+i,2*r+j)
   summary['multiStocks']+=1;c=certificate(H)
   if not c:print('SURVIVOR',mask,side,S,flush=True);raise AssertionError()
   certs.append({'kind':'multi','mask':mask,'side':side,'counts':counts,'cert':c});summary['multiExcluded']+=1
raw=json.dumps(certs,separators=(',',':')).encode();summary['certs']=len(certs);summary['certSha']=hashlib.sha256(raw).hexdigest()
print(json.dumps(summary,separators=(',',':')))
print(base64.b64encode(gzip.compress(raw,mtime=0)).decode())