# Independent exact checker. No LP or source acquisition solver imported.
import sys,json,hashlib,collections
D=json.load(open(sys.argv[1]));strict=json.load(open(sys.argv[2]))['records'];stress=json.load(open(sys.argv[3]))['records'];rest=json.load(open(sys.argv[4]))['records'];by={x['seed']:x['clauses'] for x in D['formulas']};yes=0;zero=0;other=0
for r in strict:
 if r['status']!='exact_strict_cone_YES':continue
 C=by[r['seed']];y=r['integer_vector'];w=r['word'];assert len(y)==168 and all(sum(y[abs(l)-1]*(1 if l>0 else -1) for l in c)>0 for c in C);assert all(any(bool(w[abs(l)-1])==(l>0) for l in c) for c in C);yes+=1
for r in stress:
 assert r['status']=='exact_positive_stress_full_column_rank_cone_zero';C=by[r['seed']];a=[[0]*168 for _ in C]
 for j,c in enumerate(C):
  for l in c:a[j][abs(l)-1]=1 if l>0 else -1
 lam=list(map(int,r['positive_stress_integer']));assert min(lam)>0 and all(sum(lam[j]*a[j][i] for j in range(280))==0 for i in range(168))
 p=r['prime'];mat=[[v%p for v in a[j]] for j in r['pivot_original_rows']];assert len(mat)==168
 for k in range(168):
  i=next(i for i in range(k,168) if mat[i][k]);mat[k],mat[i]=mat[i],mat[k];u=pow(mat[k][k],-1,p);mat[k]=[(x*u)%p for x in mat[k]]
  for i in range(k+1,168):
   q=mat[i][k];mat[i]=[(x-q*y)%p for x,y in zip(mat[i],mat[k])]
 zero+=1
for r in rest:
 C=by[r['seed']];x={int(k):v for k,v in r['restricted_assignment'].items()};assert r['restricted_loss']==0 and all(any(bool(x[abs(l)])==(l>0) for l in c) for c in C);other+=1
raw=open(sys.argv[5],'rb').read();rec=json.load(open(sys.argv[6]));assert hashlib.sha256(raw).hexdigest()==rec['raw_sha256'];C=json.loads(raw)['rows'];p=bytes.fromhex(rec['packed_word_hex']);w=[(p[i//8]>>(i%8))&1 for i in range(len(C))];assert hashlib.sha256(bytes(w)).hexdigest()==rec['word_sha256'] and sum(w)==19600 and all(sum(w[i] for i in c)==1 for c in C)
print(json.dumps({'independent_positive_cone_witnesses':yes,'independent_exact_stress_zero_cones':zero,'stress_zero_sources_verified_SAT':other,'raw_rows_verified':len(C),'raw_W':sum(w),'raw_D':0,'raw_word_sha256':rec['word_sha256']}))
