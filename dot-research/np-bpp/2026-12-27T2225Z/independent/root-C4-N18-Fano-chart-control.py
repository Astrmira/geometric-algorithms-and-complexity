import itertools,collections,json
edges=[]
for i in range(3): edges.extend([(2*i,2*i+1),(2*i,2*i+1)])
for i in range(3):edges.append((2*i+1,2*((i+1)%3)))
R=[]
for v in range(6):
 inc=[i for i,e in enumerate(edges) if v in e]
 assert len(inc)==3
 for minority in inc:
  R.append([2*i+(int(edges[i][1]==v)^int(i==minority)) for i in inc])
assert len(set(tuple(sorted(r)) for r in R))==18 and all(len(set(r))==3 for r in R)
deg=collections.Counter(v for row in R for v in row)
assert len(deg)==18 and set(deg.values())=={3}
seen={0}
while True:
 old=len(seen)
 for row in R:
  if seen.intersection(row):seen.update(row)
 if len(seen)==old:break
assert len(seen)==18
M=[sum(1<<v for v in R[i]) for i in range(18)]
query=(1<<0)|(1<<4)|(1<<8)
words=[x for x in range(1<<18) if all((m&x).bit_count()%2 for m in M)]
def labels(xs):
 base=xs[0];ds=[x^base for x in xs]
 return {sum(((x>>v)&1)<<i for i,x in enumerate(ds)) for v in range(18)}-{0}
out=dict(rows=R,proper_cubic_connected=True,full_odd_words=len(words),full_normal_labels=len(labels(words)),branches=[])
assert len(words)==16 and len(labels(words))==7
for q in (0,1):
 xs=[x for x in words if (x&query).bit_count()%2==q]
 ex=[x for x in xs if all((x&m).bit_count()==1 for m in M)]
 assert len(xs)==8 and len(labels(xs))==7 and len(ex)>0
 out['branches'].append(dict(rhs=q,odd_words=len(xs),normal_labels=len(labels(xs)),exact_words=len(ex),witness=[i for i in range(18) if ex[0]>>i&1]))
print(json.dumps(out,sort_keys=True))
