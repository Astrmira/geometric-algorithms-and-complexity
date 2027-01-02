from generate_all import *
from verify_base import test
from collections import Counter
import tempfile,subprocess,gzip,argparse
def H(b):return hashlib.sha256(b).hexdigest()
def readproof(r,P):
 if 'parts'in r:
  q=[]
  for a in r['parts']:
   b=(P/a['file']).read_bytes();assert len(b)==a['bytes']and H(b)==a['sha256'];q.append(b)
  g=b''.join(q)
 else:g=(P/r['file']).read_bytes()
 assert len(g)==r['compressed_bytes']and H(g)==r['compressed_sha256'];q=gzip.decompress(g);assert len(q)==r['raw_bytes']and H(q)==r['raw_sha256'];return q
def lower_check(B,R):
 nall=0;gp=0;ac=0;sg=0
 for r in R:
  rid,f,m=r['source'],r['family'],r['m'];assert m==CAPS[rid][f-6] and m>=2
  z={'n':15,'signs':B[rid]['extension'],'family':list(range(15))};p,ch,S,F,O,stats=sectors(z,f);assert S==r['sectors'];n=15
  A={(a,b):s for a,b,s in r['local_colors']};T={(a,b,c):s for a,b,c,s in r['local_signs']}
  assert set(A)==set(combinations(range(m),2))and all(0<=s<len(S)for s in A.values())
  assert set(T)==set(combinations(range(m),3))and all(s in(-1,1)for s in T.values())
  C=get_ch(ch,p,n,S,A,T);L=[i for i in range(n+m)if i!=p]
  for W in combinations(L,4):
   assert len({(-1)**i*C(*(W[:i]+W[i+1:]))for i in range(4)})==2;ac+=1
  for W in combinations(L,5):
   for x in W:
    a,b,c,d=[i for i in W if i!=x];assert len({C(x,a,b)*C(x,c,d),-C(x,a,c)*C(x,b,d),C(x,a,d)*C(x,b,c)})==2;gp+=1
  Q=[i for i in L if i>=6];assert all(C(0,a,b)==-C(3,a,b)for a,b in combinations(Q,2));sg+=len(Q)*(len(Q)-1)//2
  assert all(C(a,(a+1)%6,i)>0 for a in range(6)for i in L if i not in(a,(a+1)%6))
  E=convex_all(lambda a,b,c:C(L[a],L[b],L[c]),len(L),7);assert not E[7]
  nall+=1
 assert {(r['source'],r['family'])for r in R}=={(rid,f)for rid in range(1,7)for f in range(6,15)if CAPS[rid][f-6]>1}
 print('MATCH individual abstract lower module stocks',nall,'GP',gp,'acyclic',ac,'gate pairs',sg,flush=True)
def check(base,sel):
 B=json.load(open(D/'optimized-realized.json'));assert len(B)==7
 for b in B:
  r=test(b);assert r['n']==15 and r['actual_inner_deletions']==9
 print('MATCH all seven original nonrealizable no-seven templates',flush=True)
 R=json.load(open(D/'local-lower.json'));lower_check(B,R)
 A={(r['source'],r['family']):r for r in json.load(open(D/'formulas.json'))};O={(r['source'],r['family']):r for r in json.load(open(D/'proofs.json'))};assert set(A)==set(O)=={(i,f)for i in range(1,7)for f in range(6,15)}
 # Exact dependency proof and formula hashes. A same CNF needs only one replay.
 assert H((base/'manifest.json').read_bytes())=='4df7f060d9771322ba01607419dc3c0ba63f78b8dc1154b61d13abced66c4324'
 F0={r['family']:r for r in json.load(open(base/'formula-manifest.json'))};P0={r['family']:r for r in json.load(open(base/'proof-manifest.json'))};S={'8fbc5846366605b2af383732f8b1f7745e10d258923992352291656bff8fb701', '6d244533ec9f1176ff965a0ef1bc4561afda6d5608deecf6ed776e1ff18bae9d', 'ed4ba5135e53e79283413f57d8331d93780921507e4818ed7037e29a15362e9c', '808ec7d58111e08a4a35d1cc5214011b80929d3ff3505995eaab093255115330', '6085886afaa3efe04df549dec42159c5b9e6721bd7d4b28c80d866f048ac42f0'}
 with tempfile.TemporaryDirectory(prefix='es-seven-template-caps-')as t:
  P=Path(t);ex=P/'rupcheck';subprocess.run(['g++','-O3','-std=c++17',str(D/'rupcheck.cpp'),'-o',str(ex)],check=True)
  for i,f in sorted(A):
   if sel and i not in sel:continue
   C,b,M=generate_template(B,i,f,A[i,f]['mode']);assert M==A[i,f]and M['sha256']==O[i,f]['formula_sha256'];r=O[i,f];key=M['sha256']
   if M['direct_empty']:
    assert r['method']=='direct empty'and not M['sectors'];print('MATCH',i,f,'cap',M['m']-1,'direct empty',flush=True);continue
   if r['method']=='base dependency':
    j=r['family'] # dictionary may contain overwritten family from reused proof entry; explicit id checked by hash fallback.
    j=next(f0 for f0 in F0 if F0[f0]['sha256']==key);q=readproof(P0[j],base)
   else:q=readproof(r,D)
   if key not in S:
    x=P/'formula.cnf';x.write_bytes(b);s=subprocess.run([str(ex),str(x)],input=q,stdout=subprocess.PIPE,stderr=subprocess.PIPE,check=True).stdout.decode().strip();assert s.startswith('MATCH')and ' RAT 0 'in s;S.add(key)
   else:s='MATCH identical formula already replayed'
   print('MATCH',i,f,'cap',M['m']-1,'mode',M['mode'],s,flush=True)
 print('MATCH requested template independent caps and aggregate upper bounds',[(i,CAPS[i],6+sum(CAPS[i]))for i in range(1,7)if not sel or i in sel],'distinct proof formulas',len(S),flush=True)
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--base-dir',required=True,type=Path);p.add_argument('sources',nargs='*',type=int);a=p.parse_args();check(a.base_dir,set(a.sources))
