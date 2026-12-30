import pathlib,json,hashlib,gzip,base64,sys
root=pathlib.Path(__file__).resolve().parent
m=json.loads((root/'archive-manifest.json').read_text());b=''
for p in m['parts']:
 t=(root/p['file']).read_text().strip();assert len(t)==p['characters'] and hashlib.sha256(t.encode()).hexdigest()==p['sha256'];b+=t
gz=base64.b64decode(b,validate=True);assert hashlib.sha256(gz).hexdigest()==m['gzip_sha256'];raw=gzip.decompress(gz);assert hashlib.sha256(raw).hexdigest()==m['uncompressed_sha256'];payload=json.loads(raw);assert payload['manifest']==m['raw_manifest'];dest=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else 'restored');dest.mkdir(exist_ok=True)
assert len(payload['files'])==len(payload['manifest']['files'])
for e in payload['manifest']['files']:
 name=e['alias'];assert pathlib.Path(name).name==name and name not in ('.','..');data=base64.b64decode(payload['files'][name],validate=True);assert len(data)==e['bytes'] and hashlib.sha256(data).hexdigest()==e['sha256'];(dest/name).write_bytes(data)
print('Restored and independently checked',len(payload['files']),'files. Run node global-replay.js in the output directory.')
