import json,struct,io,sys
from PIL import Image, ImageFilter
src,dst=sys.argv[1],sys.argv[2]
d=open(src,'rb').read(); jl=struct.unpack('<I',d[12:16])[0]; j=json.loads(d[20:20+jl]); bo=20+jl; bl=struct.unpack('<I',d[bo:bo+4])[0]; bin_=d[bo+8:bo+8+bl]
bv=j['bufferViews']; data=[bin_[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']] for v in bv]
saved=0
for im in j['images']:
    if not (im.get('name','').startswith('ao_')): continue
    i=im['bufferView']; pic=Image.open(io.BytesIO(data[i])).convert('L')
    pic=pic.filter(ImageFilter.MedianFilter(3)).filter(ImageFilter.GaussianBlur(1.2))
    w=min(pic.size[0],512); pic=pic.resize((w,w),Image.LANCZOS)
    out=io.BytesIO(); pic.convert('RGB').save(out,'WEBP',quality=72,method=6); nb=out.getvalue()
    saved+=len(data[i])-len(nb); data[i]=nb
buf=bytearray()
for v,b in zip(bv,data):
    while len(buf)%4: buf.append(0)
    v['byteOffset']=len(buf); v['byteLength']=len(b); buf+=b
while len(buf)%4: buf.append(0)
j['buffers'][0]['byteLength']=len(buf)
js=json.dumps(j,separators=(',',':')).encode()
while len(js)%4: js+=b' '
out=b'glTF'+struct.pack('<II',2,12+8+len(js)+8+len(buf))+struct.pack('<I',len(js))+b'JSON'+js+struct.pack('<I',len(buf))+b'BIN\x00'+bytes(buf)
open(dst,'wb').write(out); print('hemat MB',round(saved/1e6,2))
