import argparse,base64,gzip,hashlib,itertools,json,pathlib
def sha(b): return hashlib.sha256(b).hexdigest()
def read(path):
 p=pathlib.Path(path); b=p.read_bytes()
 if p.name.endswith('.gz.b64'): b=gzip.decompress(base64.b64decode(b))
 return b,json.loads(b)
def assert_witness(w,n):
 key=w['key']; tris=list(itertools.combinations(range(n),3)); assert len(key)==len(tris)
 xo=w['xOrder']; ao=w['slopeOrder']; s=w['switch']; p=w['p']
 assert sorted(xo)==sorted(ao)==list(range(1,n)) and len(s)==n and all(v in (-1,1) for v in s)
 X={u:i for i,u in enumerate(xo)}; A={u:i for i,u in enumerate(ao)}
 assert p==[A[i] for i in xo]
 for I in itertools.combinations(range(n-1),4):
  q=[p[i] for i in I];pat=''.join(str(1+sum(y<x for y in q)) for x in q)
  assert pat not in ('2413','3142')
 for bit,(a,b,c) in zip(key,tris):
  if a==0:z=1 if X[b]<X[c] else -1
  else:
   ids=[a,b,c]; order=sorted(ids,key=lambda j:X[j])
   parity=(-1)**sum(X[ids[i]]>X[ids[j]] for i in range(3) for j in range(i+1,3))
   z=parity*(1 if A[order[2]]>A[order[0]] else -1)
  z*=s[a]*s[b]*s[c];assert bit==('1' if z>0 else '0')
def verify_stage(n,parents,K,worker,root,W,meta,expected_count,expected_classes):
 children=set(); covered=[]; admitted=0; witness_count=0; checks=0; rows=[]
 for k in range(K):
  d=worker if k in W else root
  raw,x=read(pathlib.Path(d)/f'shard{n}-{k}.json.gz.b64')
  assert sha(raw)==meta[k]
  idx=list(range(k,len(parents),K))
  assert x['n']==n and x['base']==n-1 and x['shardCount']==K and x['shardIndex']==k
  assert x['parentCount']==len(parents) and x['parentIndices']==idx
  assert x['counter'] is None and x['admitted']==x['positive']
  assert [t['parent'] for t in x['transition']]==idx
  assert sum(t['admitted'] for t in x['transition'])==x['admitted']
  assert all(t['key']==parents[t['parent']] for t in x['transition'])
  keys=x['keys']; assert keys==sorted(set(keys)) and len(keys)==x['classes']
  assert sorted(set(y for t in x['transition'] for y in t['children']))==keys
  assert sorted(w['key'] for w in x['witnesses'])==keys
  for w in x['witnesses']: assert_witness(w,n)
  witness_count+=len(keys); admitted+=x['admitted']; children.update(keys); covered+=idx; checks+=x['checks']
  rows.append({'k':k,'parents':len(idx),'admitted':x['admitted'],'classes':len(keys),'checks':x['checks'],'sha':sha(raw)})
 assert sorted(covered)==list(range(len(parents))) and len(covered)==len(set(covered))
 assert admitted==expected_count and len(children)==expected_classes
 keys=sorted(children)
 return keys,{'n':n,'parents':len(covered),'admitted':admitted,'positive':admitted,'classes':len(keys),'witnessRecords':witness_count,'rawCheckFieldSum':checks,'rows':rows}
def main():
 ap=argparse.ArgumentParser()
 ap.add_argument('--manifest',required=True)
 ap.add_argument('--keys11',required=True);ap.add_argument('--keys12',required=True);ap.add_argument('--keys13',required=True)
 for n in (12,13):
  ap.add_argument(f'--worker{n}',required=True);ap.add_argument(f'--root{n}',required=True)
 a=ap.parse_args();M=json.loads(pathlib.Path(a.manifest).read_text())
 _,P11=read(a.keys11);assert len(P11)==173 and P11==sorted(set(P11))
 raw12,P12=read(a.keys12);assert sha(raw12)==M['stage12']['keysSHA256'] and len(P12)==603
 m12={x['k']:x['jsonSHA256'] for x in M['stage12']['own']}
 m12.update({x['shardIndex']:x['sha'] for x in M['stage12']['root']})
 k12,s12=verify_stage(12,P11,8,a.worker12,a.root12,set(range(4)),m12,7757,603);assert k12==P12
 raw13,P13=read(a.keys13);assert sha(raw13)==M['stage13']['keysSHA256'] and len(P13)==2187
 m13={x['k']:x['sha'] for x in M['stage13']['shards']}
 k13,s13=verify_stage(13,P12,16,a.worker13,a.root13,{0,1,2},m13,29538,2187);assert k13==P13
 compact=json.dumps(k13,separators=(',',':')).encode();assert len(compact)==M['compact13']['bytes'] and sha(compact)==M['compact13']['sha']
 assert s13['rawCheckFieldSum']==59427631 and s13['witnessRecords']==11872
 print(json.dumps({'stage12':s12,'stage13':s13,'keys13SHA':sha(raw13),'compact13SHA':sha(compact)},separators=(',',':')))
if __name__=='__main__':main()
