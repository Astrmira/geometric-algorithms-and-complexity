#!/usr/bin/env python3
# Independent recheck of a stored compact monotone RUP certificate without any SAT solver.
import gzip,hashlib,json,pathlib,subprocess,sys,tempfile,os
import generator
def digest(x):return hashlib.sha256(x).hexdigest()
root=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '.');checker=os.environ.get('RUP_CHECKER','./checker')
summary=json.loads((root/'native-summary.json').read_text());allok=0
for case in summary['cases']:
 n=case['n'];N,C=generator.cnf(n,case.get('pair'),case.get('end'),case['orient'])
 raw=(f'p cnf {N} {len(C)}\n'+''.join(' '.join(map(str,c))+' 0\n' for c in C)).encode()
 assert (N,len(C),digest(raw))==(case['vars'],case['clauses'],case['cnf_sha'])
 z=(root/case['core_file']['name']).read_bytes();assert len(z)==case['core_file']['bytes'] and digest(z)==case['core_file']['sha256']
 c=gzip.decompress(z);assert digest(c)==case['core']['core_sha'];lines=c.splitlines()
 assert lines[0].startswith(b'PASS ') and lines[1].startswith(b'CORE')
 ids=list(map(int,lines[1].split()[1:]));assert len(ids)==len(set(ids))==case['core']['core_cnf'] and all(0<=i<len(C) for i in ids)
 proof=b'\n'.join(lines[2:])+b'\n';assert len(lines)-2==case['core']['core_proof'] and lines[-1]==b'0'
 C1=[C[i] for i in ids];sub=(f'p cnf {N} {len(C1)}\n'+''.join(' '.join(map(str,c))+' 0\n' for c in C1)).encode()
 # Use private ephemeral files; Linux memfd avoids disk. No solver is imported or invoked.
 def mem(data):
  d=os.memfd_create('verified-core');os.write(d,data);os.lseek(d,0,0);return d
 a,b=mem(sub),mem(proof);r=subprocess.run([checker,f'/proc/self/fd/{a}',f'/proc/self/fd/{b}'],pass_fds=(a,b),capture_output=True);os.close(a);os.close(b)
 assert r.returncode==0 and r.stdout.startswith(b'PASS '), (case['case'],r.stderr.decode())
 if '--python' in sys.argv:assert generator.verify_rup(C1,proof,N)['ok']
 print(case['case'],case['cnf_sha'],r.stdout.splitlines()[0].decode(),flush=True);allok+=1
assert allok==18
print('ALL',allok,'COMPLETE MIXED CASES PASS')
