import json,struct,sys,hashlib,collections,math
raw=open(sys.argv[1],'rb').read();R=json.loads(raw)['rows'];N=len(R)
al=json.load(open(sys.argv[2]))['read'];b=open(sys.argv[3],'rb').read();k,w=struct.unpack_from('<II',b);w*=8;D=[int.from_bytes(b[8+i*w:8+(i+1)*w],'little') for i in range(k)]
a=[D[j] if j>=0 else 0 for j,z in al];off=[z for j,z in al]
result=json.load(open(sys.argv[4]));x=result['word'];assert hashlib.sha256(raw).hexdigest()==result['raw_sha256'];assert len(x)==N and all(v in (0,1) for v in x)
y={0:0}
for v,z,t in zip(a,off,x):
 u=t^z
 if v in y:assert y[v]==u
 else:y[v]=u
assert all((a[i]^a[j]^a[k])==0 and off[i]^off[j]^off[k]==1 for i,j,k in R)
cnt=collections.Counter()
for r in R:
 p=tuple(sorted(v for v,n in collections.Counter(a[i] for i in r).items() if v and n%2));cnt[p]+=1
cnt.pop((),0);g=math.gcd(*cnt.values())
assert g==72 and all(n%g==0 for n in cnt.values())
W=sum(x);defect=sum(sum(x[i] for i in r)%2==0 for r in R)
assert W<=N//3 and defect==g==result['D'] and W==result['min_single_defect_W'];assert hashlib.sha256(bytes(x)).hexdigest()==result['word_sha256']
print(json.dumps({'verified_physical_W':W,'verified_physical_D':defect,'normal_alias_classes':len(y)-1,'nontrivial_parity_scopes':len(cnt),'gcd_physical_owner_counts':g,'scope':'certificate of exact represented minimum conditional on separately verified full odd NO beta>0, no arbitrary full physical minimum claim'}))
