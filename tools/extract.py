"""python tools/extract.py /path/to/model.safetensors (openai-community/gpt2)"""
import hashlib,json,sys
from pathlib import Path
import numpy as np
path=Path(sys.argv[1])
with path.open('rb') as f:
 digest=hashlib.file_digest(f,'sha256').hexdigest()
 assert digest=='248dfc3911869ec493c76e65bf2fcf7f615828b0254c12b473182f0f81d3a707'
 f.seek(0)
 header=json.loads(f.read(int.from_bytes(f.read(8),'little')))
 offset=f.tell()
def read(name):
 t=header[name]
 assert t['dtype']=='F32'
 return np.memmap(path,mode='r',dtype='<f4',offset=offset+t['data_offsets'][0],shape=tuple(t['shape']))
ids=[464,3797,3332] # The | ␣cat | ␣sat
emb=read('wte.weight')[ids]
x=emb+read('wpe.weight')[:3]
z=(x-x.mean(-1,keepdims=True))/np.sqrt(x.var(-1,keepdims=True)+1e-5)
z=z*read('h.0.ln_1.weight')+read('h.0.ln_1.bias')
q,k,v=np.split(z@read('h.0.attn.c_attn.weight')+read('h.0.attn.c_attn.bias'),3,axis=1)
scores=q[:,:64]@k[:,:64].T/8
scores[np.triu_indices(3,1)]=-np.inf
a=np.exp(scores-scores.max(1,keepdims=True))
a/=a.sum(1,keepdims=True)
assert np.allclose(a.sum(1),1)
Path('src/gpt.json').write_text(json.dumps(dict(ids=ids,weights=a.tolist(),embedding=emb[:,:3].tolist(),sha256=digest),indent=2))
