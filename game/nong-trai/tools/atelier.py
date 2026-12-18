"""blender -b BanhMi.blend -P tools/atelier.py"""
import bpy, numpy as np, os, zlib, struct
from pathlib import Path
output=Path(__file__).resolve().parents[1]/'art'/'atelier.bin'
objects=bpy.data.objects
out=bytearray()
def array(data,prop,dim,dtype='f'):
 a=np.empty((len(data),dim),dtype=dtype)
 data.foreach_get(prop,a.ravel())
 return a
def xyz(v):
 return v[:,[0,2,1]]*[1,1,-1]
def coords(v):
 assert np.abs(v).max()<1.6
 return np.rint(v*20000).astype('<i2').tobytes()
for name in ['BM_'+str(i) for i in range(18)]+['Braid0','Braid1','Hem','Lace']:
 o=objects[name]
 d=o.data
 d.calc_loop_triangles()
 p=xyz(array(d.vertices,'co',3))
 n=xyz(array(d.vertices,'normal',3))
 ind=array(d.loop_triangles,'vertices',3,'i')
 if d.color_attributes:
  c=np.zeros_like(n)
  c[array(d.loops,'vertex_index',1,'i').ravel()]=array(d.color_attributes[0].data,'color',4)[:,:3]
 else:
  c=np.broadcast_to(o.data.materials[0].node_tree.nodes.get('Principled BSDF').inputs[0].default_value[:3],p.shape)
 print(name,len(p),p.min(0),p.max(0),flush=True)
 out+=struct.pack('<II',len(p),ind.size)
 out+=coords(p)
 out+=np.rint(n*127).astype('i1').tobytes()
 out+=np.rint(np.sqrt(c.clip(0,1))*255).astype('u1').tobytes()
 out+=ind.astype('<u2' if len(p)<65536 else '<u4').tobytes()
# Each fibre consists of three triangular rings. Keep their spine and rebuild
# the rings on the GPU relative to the correct articulated ear or body.
p=array(objects['Fleece'].data.vertices,'co',3).reshape(-1,3,3,3).mean(2)
assert len(p)==55200
for i,lo,hi in [(13,0,46000),(15,46000,50600),(16,50600,55200)]:
 inv=np.array(objects['BM_'+str(i)].matrix_world.inverted())
 v=p[lo:hi].reshape(-1,3)@inv[:3,:3].T+inv[:3,3]
 out+=coords(xyz(v))
output.write_bytes(zlib.compress(out,6))
print(len(out),output.stat().st_size)
