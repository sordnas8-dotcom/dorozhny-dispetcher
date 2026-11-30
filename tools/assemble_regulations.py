"""Restore byte-identical regulation documents from repository parts."""
from pathlib import Path
import hashlib,json

def assemble(root:Path):
 root=root.resolve()
 manifest=root/'regulation-assets.json'
 if not manifest.exists():return
 target_root=(root/'docs/resources/regulations').resolve()
 parts_root=(root/'regulation-assets').resolve()
 for row in json.loads(manifest.read_text()):
  target=(root/'docs'/row['path']).resolve()
  if not target.is_relative_to(target_root):raise ValueError('Invalid regulation target')
  target.parent.mkdir(parents=True,exist_ok=True)
  digest=hashlib.sha256();size=0
  temp=target.with_suffix(target.suffix+'.pending')
  try:
   with temp.open('wb') as dst:
    for name in row['parts']:
     source=(root/name).resolve()
     if not source.is_relative_to(parts_root):raise ValueError('Invalid regulation part')
     with source.open('rb') as src:
      while chunk:=src.read(1024*1024):dst.write(chunk);digest.update(chunk);size+=len(chunk)
   if size!=row['bytes'] or digest.hexdigest()!=row['sha256']:raise ValueError('Regulation integrity check failed: '+row['path'])
   temp.replace(target)
  finally:
   temp.unlink(missing_ok=True)
 print('Regulations ready; all original document checksums verified.')

if __name__=='__main__':assemble(Path('.'))
