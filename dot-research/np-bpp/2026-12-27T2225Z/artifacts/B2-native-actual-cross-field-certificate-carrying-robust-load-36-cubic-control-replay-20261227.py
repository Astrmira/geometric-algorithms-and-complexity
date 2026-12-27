import itertools,collections,hashlib,json
T=[(0,3,4),(1,4,5),(2,5,3)];E=[(0,6,7),(1,6,7),(2,6,7)];P=T+E
mt=set();me=set();exact=[];tight3=0;tight2=0;table=[]
for x in itertools.product((0,1),repeat=8):
 s=sum(x[:3]);qt=sum(sum(x[i] for i in r)!=1 for r in T);qe=sum(sum(x[i] for i in r)!=1 for r in E)
 assert 3-s<=3*qt+2*qe
 if qt==0:mt.add(tuple(x[:3]))
 if qe==0:me.add(tuple(x[:3]))
 if qt==qe==0:exact.append(x)
 if s==0 and qt==1 and qe==0:tight3+=1
 if s==1 and qt==0 and qe==1:tight2+=1
 table.append([list(x),qt,qe])
assert len(mt)==4 and len(me)==2 and len(exact)==1 and tight3 and tight2
R=[tuple(8*c+i for i in r) for c in range(3) for r in P];N=24;word=[1,1,1,0,0,0,0,0]*3
for v in range(6):
 u=N;s=N+1;N+=2
 for c in range(3):R.append((8*c+v,u,s))
 word.extend([1-word[v],0])
assert N==len(R)==len(word)==36 and len(set(tuple(sorted(r)) for r in R))==36 and all(len(set(r))==3 for r in R)
deg=collections.Counter(x for r in R for x in r);assert all(deg[i]==3 for i in range(N))
seen={0};Q=[0]
G=collections.defaultdict(list)
for r,row in enumerate(R):
 for v in row:G[v].append(N+r);G[N+r].append(v)
for x in Q:
 for y in G[x]:
  if y not in seen:seen.add(y);Q.append(y)
assert len(Q)==72 and all(sum(word[v] for v in r)==1 for r in R)
out={'N':N,'rows':R,'exact_word':[i for i,x in enumerate(word) if x],'partial_states':len(table),'triangle_menu':sorted(mt),'equality_menu':sorted(me),'joint_full_exact_words':len(exact),'tight3':tight3,'tight2':tight2,'partial_table_sha':hashlib.sha256(json.dumps(table,separators=(',',':')).encode()).hexdigest()}
print(json.dumps(out,separators=(',',':')))
