"""Blender 4.3: blender -b -P tools/villagers.py. Coordinates in Y-up metres."""
import bpy,math,os
from math import sin,cos,pi,tau
from pathlib import Path
from mathutils import Vector as V
B=bpy.ops
B.wm.read_factory_settings(use_empty=True)
out=Path(__file__).resolve().parents[1]/'art'/'villagers.glb'
cream='fff0ce'; gold='ffbc39'; red='dc4144'; leather='773925'
verts=[];faces=[];colors=[]
def grid(c,n,m,sample):
 start=len(verts)
 rgb=[(int(c[i:i+2],16)/255)**2.2 for i in (0,2,4)]
 for j in range(m+1):
  for k in range(n):
   x,y,z=sample(tau*k/n,j/m,j)
   verts.append((x,-z,y));colors.extend((*rgb,1))
   if j<m:
    a=start+n*j+k;b=start+n*j+(k+1)%n
    faces.append((a,b,b+n,a+n))
def finish(label):
 d=bpy.data.meshes.new(label);d.from_pydata(verts,[],faces);d.update()
 d.polygons.foreach_set('use_smooth',[True]*len(faces))
 att=d.color_attributes.new('Color','BYTE_COLOR','POINT')
 att.data.foreach_set('color',colors)
 o=bpy.data.objects.new(label,d);bpy.context.scene.collection.objects.link(o)
 verts.clear();faces.clear();colors.clear()
def oval(c,x,y,z,w,h=None,d=None,roll=0,n=12):
 def sample(a,t,j):
  A=sin(pi*t)*w*sin(a);H=-cos(pi*t)*(h or w)
  return x+A*cos(roll)-H*sin(roll),y+H*cos(roll)+A*sin(roll),z+sin(pi*t)*(d or w)*cos(a)
 grid(c,n,max(6,int(n*.6)),sample)
def profile(c,rows,fold=0,n=36):
 def sample(a,t,j):
  y,r,z=rows[j];f=1+fold*(1-t)*cos(10*a+.7*t)
  return r*f*sin(a),y+fold*.09*(1-t)*sin(10*a),z*f*cos(a)
 grid(c,n,len(rows)-1,sample)
def cord(c,ps,w,n=7):
 pts=[V(p[:3]) for p in ps];frames=[]
 for j,p in enumerate(pts):
  tangent=(pts[min(j+1,len(ps)-1)]-pts[max(j-1,0)]).normalized()
  u=tangent.orthogonal().normalized() if j==0 else prev.cross(tangent).normalized()
  prev=tangent.cross(u);frames.append((u,prev))
 def sample(a,t,j):
  u,v=frames[j]
  return pts[j]+(u*cos(a)+v*sin(a))*(ps[j][3] if len(ps[j])>3 else w)
 grid(c,n,len(ps)-1,sample)
def flower(x,y,z,r,c):
 for j in range(6):
  a=j*tau/6;oval(c,x+r*sin(a),y+r*cos(a),z,r*.57,r*.9,r*.48,-a,8)
 oval(gold,x,y,z+r*.37,r*.74)
def bow(x,y,z,c):
 for s in (-1,1):oval(c,x+s*.064,y+.012,z,.079,.055,.036,s*.45)
 oval(gold,x,y,z+.03,.036)
for i,(coat,hair) in enumerate(zip(['9961ab','358781','e85b78','376bb8','ee8e29'],['e2cfbb','8e472b','9b3c25','492925','552934'])):
 skin='df9967' if i==1 else 'ffccaa'
 fem=i%2==0
 prefix='V'+str(i)
 for s in (-1,1):
  oval(cream if fem else '483954',0,-.128,0,.092,.202,.094)
  oval(leather,0,-.316,.052,.123,.085,.165,n=16)
  oval('50252b',0,-.372,.056,.119,.034,.164)
  oval(gold,0,-.267,.163,.062,.016,.014)
  finish(prefix+('FootL' if s<0 else 'FootR'))
  oval(coat,s*.035,-.083,0,.124,.167,.14,.32*s)
  cord(skin,[(s*.064,-.127,0,.074),(s*.094,-.225,.021,.076),(s*.096,-.299,.055,.059)],.06,12)
  oval(cream,s*.072,-.166,.018,.111,.046,.114,.34*s)
  oval(skin,s*.098,-.32,.065,.086,.092,.083)
  oval(skin,s*.046,-.318,.132,.043,.051,.038)
  finish(prefix+('ArmL' if s<0 else 'ArmR'))
 hem=.37 if fem else .29
 profile(coat,[(.369,.001,.001),(.37,hem,.273),(.419,hem,.275),(.526,hem*.95,.25),(.73,.244,.212),(.865,.266,.202),(.94,.243,.18),(1,.124,.122)],.082 if fem else 0,48)
 profile(cream if fem else leather,[(.399,hem+.004,.278),(.425,hem+.004,.28)],.072 if fem else 0,48)
 if i<3:
  oval('99502b' if i==1 else cream,0,.627,.2,.217,.26,.092)
  oval(coat,0,.562,.281,.151,.085,.021)
  if i==1:
   cord('f1b038',[(.055,.553,.31),(.097,.751,.293)],.019)
   oval('513a38',.1,.751,.299,.071,.039,.025,-.17)
  else:flower(0,.56,.312,.03,red if not i else '9771ca')
 else:
  for y in [.6,.72,.83]:oval(gold,0,y,.243,.024)
 if i==3:
  cord(leather,[(-.225,.945,.116),(-.122,.811,.223),(.076,.698,.256),(.279,.611,.23)],.037)
  oval('b8662c',.253,.567,.225,.202,.16,.082)
  oval('f5b770',.253,.608,.282,.185,.086,.043)
  oval(gold,.253,.558,.327,.032)
 for s in [-1,1]:
  oval(cream,.093*s,.926,.17,.119,.075,.063,.51*s)
  oval(skin,s*.447,1.314,.011,.075,.109,.072)
 bow(0,.909,.246,red if i!=2 else '5da979')
 # Layered waved hair, fringe, side locks
 oval(hair,0,1.42,-.074,.515,.493,.437,n=28)
 for s in [-1,1]:
  cord(hair,[(s*.022,1.796,.181,.094),(s*.148,1.726,.276,.135),(s*.299,1.661,.263,.114),(s*.41,1.559,.162,.085),(s*.442,1.426,.126,.054),(s*.431,1.342,.152,.001)],.12,14)
  if i==2:
   for j in range(3):
    z=.11-j*.17
    cord(hair,[(s*.386,1.65,z,.064),(s*.442,1.42,z,.106),(s*.446,1.15,z-.039,.118),(s*.49,.986,z-.11,.091),(s*.417,.879,z-.128,.001)],.11,12)
  if i==4:
   oval(hair,s*.47,1.527,-.129,.21,.229,.2,n=20)
   bow(s*.44,1.575,.066,red)
  if i==0:
   cord('8a492b',[(s*.174+.139*cos(j*tau/32),1.335+.129*sin(j*tau/32),.496) for j in range(33)],.012)
   oval('efac45',s*.415,1.214,.184,.044)
  if i==1:
   cord(hair,[(0,1.244,.469,.029),(s*.067,1.24,.475,.054),(s*.133,1.222,.454,.043),(s*.188,1.241,.419,.003)],.035,12)
 if i==0:
  cord('955334',[(-.041,1.35,.495),(0,1.366,.499),(.041,1.35,.495)],.011)
  oval(hair,0,1.871,-.097,.252,.241,.229,n=22)
  for j in range(7):oval(cream,(j-3)*.056,1.909-.008*(j-3)**2,.096,.029)
  flower(-.343,1.697,.326,.068,'be88cf')
 if i in (1,3):
  brim='24417a' if i==3 else 'a15b28'
  profile(coat,[(1.661,.486,.461),(1.771,.531,.482),(1.869,.474,.442),(1.95,.31,.288),(1.971,.001,.001)])
  oval(brim,0,1.684,.221,.51,.053,.401,n=28)
  profile(gold,[(1.741,.531,.483),(1.761,.535,.485)])
  oval(gold,0,1.825,.47,.078,.076,.024)
  if i==3:
   for s in [-1,1]:oval(cream,s*.093,1.827,.46,.059,.024,.023,.35*s)
 if i==2:
  for j in range(7):
   x=(j-3)*.121
   flower(x,1.824-x*x*1.13,.288+.04*cos(j),.056,[cream,'ff8c89','e53762'][j%3])
 if i==4:flower(.31,1.635,.375,.067,'fff1cf')
 finish(prefix+'Body')
B.export_scene.gltf(filepath=str(out),export_format='GLB',export_materials='NONE',export_vertex_color='ACTIVE',export_all_vertex_colors=True,export_attributes=True,export_yup=True)
