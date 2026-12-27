"""Independent exact certificates: all 6 head matchings and mincost extra matchings.
Verify residual potentials, not rerun the optimizer."""
import json,sys,collections,os
recipe=json.load(open(sys.argv[1]));start=json.load(open(sys.argv[2]));manifest=json.load(open(sys.argv[3]));Q=recipe['Q'];n=recipe['n'];m=recipe['m'];rows=[[] for _ in range(m)];occ=[[] for _ in range(n)]
for v in range(n):
 i,x=divmod(v,Q);z=(((v+1)^0x9e3779b9)*0x85ebca6b)&0xffffffff;z^=z>>16;z=(z*0xc2b2ae35)&0xffffffff;z^=z>>13;p=z%5;q=(z>>16)%4
 if q>=p:q+=1
 for j in range(5):
  r=j*Q+((x+recipe['shifts'][5*i+j])%Q);b=int(j==p or j==q);rows[r].append((v,b));occ[v].append((r,b))
w=start['word'].copy();total_edges=0;total_head=0;records=[]
base=os.path.dirname(sys.argv[3])
def read(n):return json.load(open(os.path.join(base,n)))
def hexwords(s):return [int(s[i:i+4],16) for i in range(0,len(s),4)]
for r in manifest['rounds']:
 old=[sum(w[v]==b for v,b in row) for row in rows];low=[i for i,c in enumerate(old) if c<2];bad={i for i,c in enumerate(old) if c==0}
 h=read(r['headFile']); e=read(r['extraFile']);assert low==hexwords(h['low']);heads=hexwords(h['headMatch']);assert len(heads)==len(low)
 match={i:v for i,v in zip(low,heads) if v!=65535};rev={v:i for i,v in match.items()};assert len(match)==len(rev)==r['maxSize'] and bad<=set(match)
 assert all(any(u==v and w[u]!=b for u,b in rows[i]) for i,v in match.items())
 # Augmenting-path witness: no free head reached from any unmatched demand row.
 seen=set(low)-set(match);q=list(seen);vis=set()
 for i in q:
  for v,b in rows[i]:
   if w[v]==b or match.get(i)==v or v in vis:continue
   vis.add(v);assert v in rev
   j=rev[v]
   if j not in seen:seen.add(j);q.append(j)
 assert len(low)-len(match)==r['delta'];total_head+=len(match)
 # Full extras matched to distinct actual majority-occurrence rows.
 assert len(e['extra'])==n and len(set(e['extra']))==n
 extra=e['extra'];used=set(extra);mas=[{i for i,b in occ[v] if b==0} for v in range(n)]
 assert all(len(x)==3 for x in mas) and all(extra[v] in mas[v] for v in range(n))
 cost=lambda v,i:int(w[v]==1 and old[i]==1)
 charged=sorted(i for v,i in enumerate(extra) if cost(v,i));assert charged==sorted(e['charged']) and len(charged)==r['b']==e['b']
 # Integer residual potential dual: all forward unused/reverse used arcs.
 S=0;V=1;R=1+n;T=1+n+m;N=T+1
 bits=bytes.fromhex(e['pot']);pot=[bits[i//8]>>(i%8)&1 for i in range(N)]
 assert N==e['potLength']
 vals=[]
 for v in range(n):
  vals.append(pot[V+v]-pot[S]) # reverse saturated source arc
  for i in mas[v]:
   c=cost(v,i)
   vals.append(-c+pot[R+i]-pot[V+v] if i==extra[v] else c+pot[V+v]-pot[R+i])
 for i in range(m):
  vals.append(pot[T]-pot[R+i] if i in used else pot[R+i]-pot[T])
 assert min(vals)>=0 and min(vals)==e['minRC'];total_edges+=len(vals)
 records.append(dict(round=r['iteration'],head_size=len(match),head_deficit=r['delta'],extra_cost=len(charged),residual_arcs=len(vals),min_reduced_cost=min(vals)))
 if r['best'] is not None:
  for v in r['best']['vars']:w[v]^=1
print(json.dumps(dict(rounds=records,head_matches_verified=total_head,residual_arcs_verified=total_edges,all_exact_dual_and_max_head_verified=True)))
