import sys,json,gzip,base64,itertools,collections,hashlib
from pathlib import Path
C=itertools.combinations
def components(V,adj):
 U=set(V);O=[]
 while U:
  s=U.pop();A={s};L=[s]
  while L:
   for q in adj[L.pop()]&U:U.remove(q);A.add(q);L.append(q)
  O.append(A)
 return O
def audit(T,name):
 T=set(map(tuple,T));F=collections.Counter(p for Q in T for p in C(Q,3));E=sorted({e for Q in T for e in C(Q,2)}-{e for Q,m in F.items()if m==1 for e in C(Q,2)})
 G={e:{f for f in E if e!=f and set(e)&set(f)}for e in E};B={e:W for W in components(E,G)for e in W}
 st=collections.Counter();pos=[]
 def dfs(i,S,V):
  if len(S)>=2:
   A={e:{f for f in S if e!=f and tuple(sorted(e+f))in T}for e in S}
   q=sum(map(len,A.values()))//2;c=len(components(S,A));z=q+c-len(S);b=len(set.union(*(B[e]for e in S)))
   assert 0<=z<=b-len(S)<=len(E)-len(S)
   if b==len(S):assert z==0;st['isolated_matching_subsets']+=1
   st.update(dict(matching_subsets=1,coincident_cycle_pairs=q,improved_support_budgets=int(b<len(E)),budget_tight=int(z==b-len(S)),positive_matching_cycle_rank=int(z>0),total_matching_cycle_rank=z))
   if z:pos.append(dict(S=S,q=q,c=c,rank=z,touching_cycles=b,total_interior_edges=len(E)))
  for j in range(i,len(E)):
   e=E[j]
   if not set(e)&V:dfs(j+1,S+[e],V|set(e))
 dfs(0,[],set())
 return dict(name=name,stats=dict(st),positive=pos)
def main(Q,R):
 O=[];S=collections.Counter()
 for x in Q['stocks']:
  if x['d']!=3:continue
  for row in x['rows']:
   a=row['core'];T=set(map(tuple,row['new_deletion_cells']))|{tuple(sorted((a,*t)))for t in row['new_visible_hull_facets']}
   z=audit(T,x['name']+':'+str(a));O.append(z);S.update(z['stats'])
 for x in R:
  z=audit(x['actual_new_lower_cells'],'cycle-witness-'+str(x['stats']['n']));assert z['positive'];O.append(z);S.update(z['stats'])
 s=json.dumps(dict(total=dict(S),rows=O),sort_keys=True,separators=(',',':'))+'\n';print('TOTAL',dict(S));print('SIZE',len(s),'SHA',hashlib.sha256(s.encode()).hexdigest());print('GZ',base64.b64encode(gzip.compress(s.encode(),mtime=0)).decode())
if __name__=='__main__':main(json.load(open(sys.argv[1])),json.load(open(sys.argv[2])))
