import json,sys,pathlib,hashlib,subprocess,os
P=pathlib.Path('independent-forward');H=lambda b:hashlib.sha256(b).hexdigest()
for o in map(int,sys.argv[1:]):
 p=f'h3-d7m2-O{o}-cone-bdd';m=json.loads((P/(p+'-forward-core.json')).read_text());a=json.loads((P/(p+'.json')).read_text());subprocess.run([sys.executable,'h3_d7_cone_bdd.py',str(o)],check=True,stdout=subprocess.DEVNULL)
 cnf=pathlib.Path(p+'.cnf');b=cnf.read_bytes();assert H(b)==a['cnf_sha'];head,body=b.split(b'\n',1);del b;ids=(P/(p+'.forward-coreids')).read_bytes();assert H(ids)==m['files'][p+'.forward-coreids']['sha'];S=list(map(int,ids.split()));assert len(S)==len(set(S))==m['rows'] and min(S)>=0
 rows=body.splitlines(keepends=True);assert max(S)<len(rows);r=f'p cnf {int(head.split()[2])} {len(S)}\n'.encode()+b''.join(rows[i] for i in sorted(S));assert H(r)==m['files'][p+'.forward-core.cnf']['sha'];del body,rows
 f=P/(p+'.root-core.cnf');f.write_bytes(r);z=P/(p+'.forward-core.rup');assert H(z.read_bytes())==m['files'][z.name]['sha'];out=subprocess.run(['./rank_rup_monotone_fast',str(f),str(z)],check=True,capture_output=True,text=True).stdout.strip();assert out==m['independent'];print(o,'original',a['cnf_sha'],'accepted',a['accepted_count'],out,flush=True);cnf.unlink()
