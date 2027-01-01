#!/usr/bin/env python3
from pathlib import Path
from fractions import Fraction as F
import hashlib,json,runpy,sys
assert __debug__
new,old=(Path(x).resolve()for x in sys.argv[1:3]);N=json.loads(new.read_bytes());M=json.loads(old.read_bytes())
assert hashlib.sha256(old.read_bytes()).hexdigest()==N['old_global_manifest_sha256']
r=N['checker'];p=new.parent/r['file'];b=p.read_bytes();assert len(b)==r['bytes'] and hashlib.sha256(b).hexdigest()==r['sha256']
ns=runpy.run_path(str(p));A=ns['replay_class0'](new)
folder=old.parent;assert hashlib.sha256((folder/'model.py').read_bytes()).hexdigest()==M['model_sha256'];sys.path.insert(0,str(folder));a=runpy.run_path(str(folder/'check-global.py'))['audit_class'];out=a(M,folder,0,F(29),F(40),A)
assert out[0]==119 and set(out[5])==set(A)
print('COMPLETE ORIENTATION CLASS0: strict contrast > 39.802 across all 119 necessary axis-order pairs.')
