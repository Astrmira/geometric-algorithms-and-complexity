from pathlib import Path
import base64,zlib,json,hashlib,sys
p=Path(__file__).resolve().parent
output=Path(sys.argv[1]) if len(sys.argv)>1 else p/'reconstructed'
output.mkdir(parents=True,exist_ok=True)
manifest=json.loads((p/'nav-fixed-N40320-portable-raw-and-raw-derived-chart-manifest-20261227.json').read_text())
for f in manifest['files']:
    chunks=[]
    for e in f['entries']:
        c=(p/e['name']).read_bytes()
        assert len(c)==e['chars'] and hashlib.sha256(c).hexdigest()==e['sha256']; chunks.append(c)
    packed=base64.b64decode(b''.join(chunks),verify=True)
    assert len(packed)==f['zlib_bytes'] and hashlib.sha256(packed).hexdigest()==f['zlib_sha256']
    data=zlib.decompress(packed)
    assert len(data)==f['bytes'] and hashlib.sha256(data).hexdigest()==f['sha256']
    out=output/f['original_basename']
    if out.exists():
        assert out.read_bytes()==data, f'existing file differs: {out}'
    else:
        out.write_bytes(data)
    print(f['stem'],len(data),f['sha256'])
