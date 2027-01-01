#!/usr/bin/env python3
from pathlib import Path
import tempfile,subprocess,sys,hashlib,json,zlib,base64
P=Path(__file__).resolve().parent
M=json.loads((P/'proof-metadata.json').read_text())
with tempfile.TemporaryDirectory() as t:
 t=Path(t);f=t/'formula.cnf';c=t/'rupcheck'
 subprocess.run([sys.executable,str(P/'build.py'),'2643994195741091',str(f)],check=True)
 b=f.read_bytes();assert hashlib.sha256(b).hexdigest()==M['CNF_sha256']
 p=b''.join((P/n).read_bytes() for n in ["proof-part-00.b64","proof-part-01.b64","proof-part-02.b64","proof-part-03.b64","proof-part-04.b64","proof-part-05.b64","proof-part-06.b64","proof-part-07.b64","proof-part-08.b64","proof-part-09.b64","proof-part-10.b64","proof-part-11.b64","proof-part-12.b64","proof-part-13.b64","proof-part-14.b64"]);assert len(p)==M['packed_bytes'] and hashlib.sha256(p).hexdigest()==M['packed_sha256']
 raw=zlib.decompress(base64.b64decode(p));assert len(raw)==M['raw_bytes'] and hashlib.sha256(raw).hexdigest()==M['raw_sha256']
 subprocess.run(['g++','-std=c++17','-O3',str(P/'rupcheck.cpp'),'-o',str(c)],check=True)
 r=subprocess.run([str(c),str(f)],input=raw,capture_output=True,check=True)
 print(r.stderr.decode(),end='');print(r.stdout.decode(),end='')
 assert r.stdout.decode().strip()=='MATCH records 104349 RUP 41016 RAT 0 deletions 63333'

