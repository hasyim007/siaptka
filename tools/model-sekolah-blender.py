import bpy, bmesh, math
from mathutils import Vector, Matrix
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene
M={}
def mat(n,c,r=0.6,m=0.0,a=1.0,e=None,es=0.0):
    if n in M: return M[n]
    x=bpy.data.materials.new(n); x.use_nodes=True; b=x.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=r; b.inputs['Metallic'].default_value=m
    if a<1: b.inputs['Alpha'].default_value=a; x.surface_render_method='BLENDED'
    if e: b.inputs['Emission Color'].default_value=(*e,1); b.inputs['Emission Strength'].default_value=es
    M[n]=x; return x
def srgb(h):
    h=h.lstrip('#'); v=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple((c/12.92) if c<=0.04045 else ((c+0.055)/1.055)**2.4 for c in v)
C=lambda h: srgb(h)
# palet: modern, hangat, aksen biru sekolah
mat('floor',C('#d8d3ca'),0.85); mat('wall',C('#f4f1ec'),0.9); mat('accent',C('#2f6fb3'),0.55); mat('accent2',C('#9cc3e6'),0.7)
mat('wood',C('#c79a6b'),0.55); mat('woodDark',C('#8a6343'),0.6); mat('metal',C('#9aa3ad'),0.35,0.8); mat('dark',C('#26303b'),0.45)
mat('glass',C('#cfe6f5'),0.05,0.0,0.22); mat('board',C('#fbfbfa'),0.25); mat('screen',C('#1b2a3a'),0.3,0,1,C('#4a90d9'),0.6)
mat('skin',C('#b98157'),0.6); mat('hair',C('#1f1a17'),0.55); mat('shirt',C('#fbfbf8'),0.8); mat('bottom',C('#c62f34'),0.7); mat('tie',C('#c62f34'),0.6)
mat('shoe',C('#1d1d1f'),0.5); mat('sock',C('#f2f2ef'),0.8); mat('jilbab',C('#f7f7f4'),0.85); mat('eye',C('#16120f'),0.3); mat('cheek',C('#d9846f'),0.7)
mat('leaf',C('#5f9a55'),0.8); mat('leaf2',C('#7bb36a'),0.8); mat('trunk',C('#7a5a3e'),0.9); mat('pot',C('#e9e4dc'),0.7); mat('red',C('#d22b2b'),0.6); mat('white',C('#f8f8f8'),0.6)
def link(o):
    if o.name not in S.collection.objects: S.collection.objects.link(o)
def _new(name,mesh): o=bpy.data.objects.new(name,mesh); link(o); return o
def box(n,sx,sy,sz,x,y,z,m,bev=0.0,rot=None):
    bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1.0); bmesh.ops.scale(bm,vec=(sx,sy,sz),verts=bm.verts)
    me=bpy.data.meshes.new(n); bm.to_mesh(me); bm.free(); o=_new(n,me); o.location=(x,y,z)
    if rot: o.rotation_euler=rot
    o.data.materials.append(M[m])
    if bev>0: md=o.modifiers.new('b','BEVEL'); md.width=bev; md.segments=3; md.limit_method='ANGLE'
    return o
def cyl(n,r,h,x,y,z,m,seg=24,rot=None,r2=None):
    bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=seg,radius1=r,radius2=r if r2 is None else r2,depth=h)
    me=bpy.data.meshes.new(n); bm.to_mesh(me); bm.free(); o=_new(n,me); o.location=(x,y,z)
    if rot: o.rotation_euler=rot
    o.data.materials.append(M[m]); return o
def sph(n,r,x,y,z,m,sc=(1,1,1),seg=20,ring=12):
    bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=seg,v_segments=ring,radius=r)
    me=bpy.data.meshes.new(n); bm.to_mesh(me); bm.free(); o=_new(n,me); o.location=(x,y,z); o.scale=sc
    o.data.materials.append(M[m]); return o
def ico(n,r,x,y,z,m,sub=1,sc=(1,1,1)):
    bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=sub,radius=r)
    me=bpy.data.meshes.new(n); bm.to_mesh(me); bm.free(); o=_new(n,me); o.location=(x,y,z); o.scale=sc
    o.data.materials.append(M[m]); return o
def capsule(n,a,b,r,m,seg=14):
    a=Vector(a); b=Vector(b); d=b-a; L=d.length
    c=cyl(n,r,L,*(a+d/2),m,seg=seg); c.rotation_mode='QUATERNION'; c.rotation_quaternion=Vector((0,0,1)).rotation_difference(d.normalized())
    s1=sph(n+'a',r,*a,m,seg=seg,ring=8); s2=sph(n+'b',r,*b,m,seg=seg,ring=8)
    return join([c,s1,s2],n)
def join(objs,name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        o.select_set(True)
        for md in list(o.modifiers):
            bpy.context.view_layer.objects.active=o; bpy.ops.object.modifier_apply(modifier=md.name)
    bpy.context.view_layer.objects.active=objs[0]
    if len(objs)>1: bpy.ops.object.join()
    o=bpy.context.view_layer.objects.active; o.name=name; o.data.name=name
    bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    return o
def smooth(o,ang=50):
    for p in o.data.polygons: p.use_smooth=True
    try:
        bpy.context.view_layer.objects.active=o; bpy.ops.object.shade_auto_smooth(angle=math.radians(ang))
    except Exception: pass
def origin_to(o,pt):
    # geser origin ke titik pt (koordinat dunia) tanpa memindah geometri
    mw=o.matrix_world.copy(); off=Vector(pt)-o.location
    o.data.transform(Matrix.Translation(-(mw.inverted()@Vector(pt)) )); o.location=Vector(pt)
def empty(n,x,y,z,rz=0):
    e=bpy.data.objects.new(n,None); link(e); e.location=(x,y,z); e.rotation_euler=(0,0,rz); e.empty_display_size=0.2; return e
ROOT={}
def group(name,objs,origin=(0,0,0)):
    r=bpy.data.objects.new(name,None); link(r); r.location=origin
    for o in objs: o.parent=r; o.matrix_parent_inverse=r.matrix_world.inverted()
    ROOT[name]=r; return r

# ================= LAB (x: -7..7, y: -5.5..5.5; koridor di y=-5.5; papan tulis di x=-7) =================
W,D,H,T=14.0,11.0,3.0,0.16
lab=[]
lab.append(box('LabFloor',W,D,0.08,0,0,-0.04,'floor'))
lab.append(box('LabRug',9.6,8.2,0.012,0.4,0.2,0.006,'accent2',0.0))
# dinding kiri (papan tulis) & kanan
lab.append(box('WallL',T,D,H,-W/2,0,H/2,'wall',0.01)); lab.append(box('WallR',T,D,H,W/2,0,H/2,'wall',0.01))
# dinding belakang dengan jendela
yb=D/2
lab.append(box('WallBLow',W,T,0.95,0,yb,0.475,'wall',0.01)); lab.append(box('WallBTop',W,T,0.5,0,yb,H-0.25,'wall',0.01))
nwin=4; ww=2.4; gap=(W-nwin*ww)/(nwin+1)
for i in range(nwin+1):
    x=-W/2+gap/2+i*(gap+ww); lab.append(box(f'Pier{i}',gap,T,H-1.45,x,yb,0.95+(H-1.45)/2,'wall',0.01))
for i in range(nwin):
    x=-W/2+gap+ww/2+i*(gap+ww)
    lab.append(box(f'Win{i}',ww,0.03,H-1.45,x,yb,0.95+(H-1.45)/2,'glass'))
    lab.append(box(f'WinF{i}',ww,0.06,0.05,x,yb-0.02,0.97,'dark')); lab.append(box(f'WinM{i}',0.04,0.06,H-1.45,x,yb-0.02,0.95+(H-1.45)/2,'dark'))
    lab.append(box(f'Sill{i}',ww+0.1,0.22,0.04,x,yb-0.15,0.95,'wood'))
# dinding kaca ke koridor, ada pintu dekat ujung kanan
yf=-D/2; door0,door1=4.3,5.6
lab.append(box('GBase',W,T,0.12,0,yf,0.06,'dark'))
lab.append(box('GTop',W,T,0.35,0,yf,H-0.175,'wall',0.01))
xs=[-7,-5.25,-3.5,-1.75,0,1.75,3.5,door0]; 
for x in xs[1:]+[door1,7]: lab.append(box(f'Mul{x}',0.06,0.1,H-0.35,x,yf,(H-0.35)/2,'dark'))
lab.append(box('GlassA',door0+7,0.03,H-0.47,(-7+door0)/2,yf,0.12+(H-0.47)/2,'glass'))
lab.append(box('GlassB',7-door1,0.03,H-0.47,(door1+7)/2,yf,0.12+(H-0.47)/2,'glass'))
lab.append(box('GStripe',door0+7,0.035,0.12,(-7+door0)/2,yf-0.005,1.25,'accent'))
lab.append(box('Door',1.25,0.05,2.3,door1-0.02,yf+0.62,1.15,'woodDark',0.01,rot=(0,0,math.radians(-80))))
# papan tulis + aksen
lab.append(box('BoardF',0.06,4.2,1.45,-W/2+0.1,0.4,1.65,'dark',0.01)); lab.append(box('Board',0.05,4.05,1.32,-W/2+0.12,0.4,1.65,'board'))
lab.append(box('BoardTray',0.12,3.0,0.04,-W/2+0.15,0.4,0.92,'metal'))
lab.append(box('TV',0.05,1.6,0.92,-W/2+0.12,-3.3,1.7,'dark',0.01)); lab.append(box('TVs',0.02,1.5,0.84,-W/2+0.15,-3.3,1.7,'screen'))
lab.append(box('AccentWall',0.02,D-0.4,1.0,W/2-0.09,0,1.9,'accent'))
# rak loker di dinding belakang kelas (x=+7)
for i in range(5):
    lab.append(box(f'Cub{i}',0.42,1.1,0.9,W/2-0.3,-3.0+i*1.25,0.45,'wood',0.01))
    lab.append(box(f'CubD{i}',0.02,0.95,0.7,W/2-0.52,-3.0+i*1.25,0.45,'pot'))
# meja guru
lab.append(box('TDesk',0.8,1.8,0.06,-5.6,2.6,0.76,'wood',0.01)); lab.append(box('TDeskB',0.7,1.7,0.7,-5.6,2.6,0.37,'wall',0.01))
lab.append(box('TMon',0.04,0.62,0.38,-5.75,2.6,1.06,'dark',0.005)); lab.append(cyl('TMonS',0.03,0.2,-5.75,2.6,0.88,'metal'))
lab.append(box('TChair',0.5,0.5,0.08,-4.85,2.6,0.48,'accent',0.02)); lab.append(box('TChairB',0.08,0.5,0.55,-4.6,2.6,0.8,'accent',0.02)); lab.append(cyl('TChairP',0.03,0.44,-4.85,2.6,0.22,'metal'))
# tanaman di sudut
for (x,y) in [(-6.5,-4.9),(6.4,4.9),(-6.5,4.9)]:
    lab.append(cyl(f'Pot{x}{y}',0.22,0.5,x,y,0.25,'pot',seg=18,r2=0.17)); lab.append(ico(f'Pl{x}{y}',0.42,x,y,0.9,'leaf',1,(1,1,1.3)))
# jam dinding
lab.append(cyl('Clock',0.22,0.04,W/2-0.1,0,2.6,'white',seg=28,rot=(0,math.radians(90),0))); lab.append(cyl('ClockR',0.24,0.03,W/2-0.11,0,2.6,'dark',seg=28,rot=(0,math.radians(90),0)))
labShell=join(lab,'LabShell')
# ===== meja komputer + kursi: satu mesh dipakai ulang (linked duplicate) =====
ws=[]
ws.append(box('DTop',0.62,1.12,0.04,0,0,0.62,'wood',0.008))
for sx in (-0.27,0.27):
    for sy in (-0.52,0.52): ws.append(box(f'DL{sx}{sy}',0.04,0.04,0.6,sx,sy,0.3,'metal'))
ws.append(box('DPanel',0.02,1.0,0.32,-0.28,0,0.42,'wall'))
ws.append(box('Kb',0.15,0.42,0.02,0.19,0,0.65,'dark',0.004)); ws.append(box('Mouse',0.08,0.05,0.025,0.2,0.32,0.65,'dark',0.008))
ws.append(box('MonB',0.03,0.56,0.36,-0.13,0,0.92,'dark',0.006)); ws.append(cyl('MonS',0.022,0.18,-0.15,0,0.73,'metal')); ws.append(box('MonF',0.14,0.2,0.012,-0.15,0,0.645,'metal',0.003))
ws.append(box('PC',0.42,0.18,0.42,-0.05,0.42,0.21,'dark',0.01))
# kursi anak (biru), duduk menghadap -x, pusat dudukan di x=+0.62 relatif meja
cx=0.58
ws.append(box('Seat',0.4,0.4,0.05,cx,0,0.4,'accent',0.02)); ws.append(box('Back',0.05,0.38,0.32,cx+0.2,0,0.7,'accent',0.02))
for sx in (-0.16,0.16):
    for sy in (-0.16,0.16): ws.append(box(f'CL{sx}{sy}',0.03,0.03,0.4,cx+sx,sy,0.2,'metal'))
ws.append(box('BackP',0.03,0.03,0.3,cx+0.2,0.14,0.52,'metal')); ws.append(box('BackP2',0.03,0.03,0.3,cx+0.2,-0.14,0.52,'metal'))
desk=join(ws,'Workstation')
scr=box('Screen',0.012,0.52,0.32,-0.112,0,0.92,'screen'); scr.name='WsScreen'; scr.data.name='WsScreen'
# 24 tempat: 4 baris (x) x 6 kursi (y), lorong tengah
rowsX=[-3.3,-0.9,1.5,3.9]; colsY=[-3.95,-2.75,-1.55,1.35,2.55,3.75]
labObjs=[labShell]; n=0
for rx in rowsX:
    for cy in colsY:
        d=bpy.data.objects.new(f'Desk_{n:02d}',desk.data); link(d); d.location=(rx,cy,0)
        s=bpy.data.objects.new(f'Screen_{n:02d}',scr.data); link(s); s.location=(rx,cy,0)
        e=empty(f'Seat_{n:02d}',rx+cx,cy,0.425); labObjs+= [d,s,e]; n+=1
bpy.data.objects.remove(desk); bpy.data.objects.remove(scr)
group('Lab',labObjs)


# ================= RUANG BARU: ruang tunggu, ruang pengawas, ruang operator =================
mat('sofa',C('#3f6f9f'),0.8); mat('cushion',C('#e6edf5'),0.85); mat('led',C('#0b1a10'),0.4,0,1,C('#36e07a'),2.0); mat('ledb',C('#0b1220'),0.4,0,1,C('#4aa8ff'),2.0)
mat('trouser',C('#3b4048'),0.75); mat('skirtA',C('#2c3e5c'),0.75); mat('jilbabA',C('#8fb3d9'),0.85); mat('shirtA',C('#dbe9f7'),0.8)
mat('hairA',C('#231c18'),0.55); mat('white_eye',C('#fbfbf8'),0.3); mat('brow',C('#2a211c'),0.6); mat('lip',C('#a4544a'),0.6)

def shell(pref,W,D,d0,d1,H=3.0,T=0.16):
    o=[]; o.append(box(pref+'Floor',W,D,0.08,0,0,-0.04,'floor'))
    o.append(box(pref+'WL',T,D,H,-W/2,0,H/2,'wall',0.01)); o.append(box(pref+'WR',T,D,H,W/2,0,H/2,'wall',0.01))
    yb=D/2; o.append(box(pref+'BLow',W,T,0.95,0,yb,0.475,'wall',0.01)); o.append(box(pref+'BTop',W,T,0.5,0,yb,H-0.25,'wall',0.01))
    n=max(1,int(W//3.4)); ww=2.2; gap=(W-n*ww)/(n+1)
    for i in range(n+1): x=-W/2+gap/2+i*(gap+ww); o.append(box(f'{pref}P{i}',gap,T,H-1.45,x,yb,0.95+(H-1.45)/2,'wall',0.01))
    for i in range(n):
        x=-W/2+gap+ww/2+i*(gap+ww); o.append(box(f'{pref}Wi{i}',ww,0.03,H-1.45,x,yb,0.95+(H-1.45)/2,'glass')); o.append(box(f'{pref}Ws{i}',ww+0.1,0.22,0.04,x,yb-0.15,0.95,'wood'))
    yf=-D/2; o.append(box(pref+'GB',W,T,0.12,0,yf,0.06,'dark')); o.append(box(pref+'GT',W,T,0.35,0,yf,H-0.175,'wall',0.01))
    xs=[x for x in [i*1.75-W/2 for i in range(1,int(W/1.75)+1)] if x<d0-0.05 or x>d1+0.05]+[d0,d1]
    for x in xs: o.append(box(f'{pref}M{x:.2f}',0.06,0.1,H-0.35,x,yf,(H-0.35)/2,'dark'))
    o.append(box(pref+'GA',d0+W/2,0.03,H-0.47,(-W/2+d0)/2,yf,0.12+(H-0.47)/2,'glass')); o.append(box(pref+'GC',W/2-d1,0.03,H-0.47,(d1+W/2)/2,yf,0.12+(H-0.47)/2,'glass'))
    o.append(box(pref+'GS',d0+W/2,0.035,0.12,(-W/2+d0)/2,yf-0.005,1.25,'accent'))
    o.append(box(pref+'Door',d1-d0,0.05,2.3,d1-0.02,yf+(d1-d0)/2,1.15,'woodDark',0.01,rot=(0,0,math.radians(-80))))
    return o
def tube(n,r1,r2,h,x,y,z,m,seg=56):
    bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=False,segments=seg,radius1=r1,radius2=r2,depth=h)
    me=bpy.data.meshes.new(n); bm.to_mesh(me); bm.free(); o=_new(n,me); o.location=(x,y,z); o.data.materials.append(M[m])
    for p in o.data.polygons: p.use_smooth=True
    sol=o.modifiers.new('so','SOLIDIFY'); sol.thickness=0.008; apply_mods(o)
    for p in o.data.polygons: p.use_smooth=True
    return o
def plant(n,x,y,s=1.0): return [cyl(n+'p',0.2*s,0.45*s,x,y,0.225*s,'pot',seg=18,r2=0.16*s), ico(n+'l',0.38*s,x,y,0.82*s,'leaf',1,(1,1,1.3))]

# ---- Ruang tunggu: 14 x 11, bangku menghadap layar di dinding x=-7, 30 tempat duduk ----
o=shell('Wt',14,11,4.3,5.6)
o.append(box('WtRug',10,8.4,0.012,0.6,0.2,0.006,'accent2'))
o.append(box('WtTVf',0.07,3.2,1.85,-6.88,0.3,1.75,'dark',0.01)); o.append(box('WtTV',0.02,3.05,1.72,-6.84,0.3,1.75,'screen'))
o.append(box('WtBoard',0.04,2.2,1.2,-6.9,-3.6,1.6,'cork' if 'cork' in M else 'wood',0.01))
for i,(x,y,c) in enumerate([(-6.88,-3.9,'accent'),(-6.88,-3.3,'red'),(-6.88,-3.95,'white')]): o.append(box(f'WtNote{i}',0.02,0.45,0.32,x+0.0,y+i*0.55,1.55+0.15*(i%2),c))
seats=[]; k=0
for rx in (-2.4,0.6,3.6):
    for cy in (-2.5,2.5):
        o.append(box(f'WtB{rx}{cy}',0.5,3.1,0.06,rx,cy,0.40,'wood',0.02)); o.append(box(f'WtBb{rx}{cy}',0.06,3.1,0.42,rx+0.26,cy,0.66,'wood',0.02))
        for lx in (-1.4,1.4): o.append(box(f'WtBl{rx}{cy}{lx}',0.42,0.06,0.38,rx+0.02,cy+lx,0.19,'dark',0.005))
        for j in range(5): seats.append((rx-0.02,cy-1.24+j*0.62));
for i,(x,y) in enumerate(seats): o.append(empty(f'Wait_{i:02d}',x,y,0.43))
for j,(x,y) in enumerate([(-6.3,4.8),(6.3,-4.8),(6.3,4.8)]): o+=plant(f'WtPl{j}',x,y)
o.append(box('WtDisp',0.35,0.35,1.1,6.5,0.5,0.55,'white',0.02)); o.append(cyl('WtGal',0.14,0.35,6.5,0.5,1.28,'glass',seg=18))
o.append(cyl('WtClock',0.22,0.04,6.92,-2,2.5,'white',seg=28,rot=(0,math.radians(90),0)))
seatE=[x for x in o if x.type=='EMPTY']; meshes=[x for x in o if x.type!='EMPTY']
group('WaitRoom',[join(meshes,'WaitShell')]+seatE)

# ---- Ruang pengawas: 7.2 x 11, meja rapat, 8 kursi, lemari ----
W2=7.2; o=shell('Gr',W2,11,1.8,2.9)
o.append(box('GrTop',1.25,5.0,0.05,0,0.4,0.75,'wood',0.01)); o.append(box('GrBase',0.9,4.6,0.7,0,0.4,0.37,'wall',0.01))
gs=[]
for sx,rot in ((0.92,0),(-0.92,math.pi)):
    for y in (-1.5,-0.3,0.9,2.1):
        x=sx; o.append(box(f'GrS{sx}{y}',0.46,0.46,0.06,x,y,0.46,'accent',0.02)); o.append(box(f'GrSb{sx}{y}',0.06,0.46,0.5,x+(0.24 if sx>0 else -0.24),y,0.78,'accent',0.02)); o.append(cyl(f'GrSp{sx}{y}',0.03,0.44,x,y,0.22,'metal'))
        gs.append((x,y,rot))
for i,(x,y,r) in enumerate(gs): o.append(empty(f'Guru_{i:02d}',x,y,0.49,r))
for i in range(3): o.append(box(f'GrCab{i}',0.5,1.0,1.9,3.3,-3.5+i*1.05,0.95,'wood',0.01))
o.append(box('GrBoard',0.04,2.4,1.1,-3.48,0.3,1.65,'board')); o.append(box('GrBoardF',0.05,2.5,1.2,-3.5,0.3,1.65,'dark',0.01))
o.append(box('GrDisp',0.35,0.35,1.1,-3.2,4.6,0.55,'white',0.02)); o+=plant('GrPl',3.2,4.7)
for i,(x,y) in enumerate([(-0.15,-1.0),(0.2,0.6),(-0.2,1.9)]): o.append(box(f'GrPap{i}',0.3,0.22,0.01,x,y,0.78,'white')); o.append(cyl(f'GrCup{i}',0.04,0.09,x+0.25,y+0.1,0.82,'white',seg=14))
seatE=[x for x in o if x.type=='EMPTY']; meshes=[x for x in o if x.type!='EMPTY']
group('GuruRoom',[join(meshes,'GuruShell')]+seatE)

# ---- Ruang operator: 7.2 x 11, meja dengan tiga monitor, rak server ----
o=shell('Op',W2,11,1.8,2.9)
for j,yc in enumerate((-1.6,1.8)):
    o.append(box(f'OpDesk{j}',0.8,2.4,0.05,-2.95,yc,0.75,'wood',0.01)); o.append(box(f'OpDb{j}',0.7,2.2,0.7,-2.95,yc,0.37,'wall',0.01))
    for m,dy in enumerate((-0.62,0,0.62)):
        o.append(box(f'OpMon{j}{m}',0.04,0.58,0.36,-3.2,yc+dy,1.1,'dark',0.006)); o.append(box(f'OpScr{j}{m}',0.01,0.54,0.32,-3.175,yc+dy,1.1,'ledb' if m==1 else 'screen'))
        o.append(cyl(f'OpSt{j}{m}',0.022,0.18,-3.22,yc+dy,0.86,'metal'))
    o.append(box(f'OpKb{j}',0.15,0.45,0.02,-2.72,yc,0.78,'dark',0.004))
    o.append(box(f'OpCh{j}',0.5,0.5,0.07,-2.1,yc,0.47,'dark',0.02)); o.append(box(f'OpChb{j}',0.07,0.5,0.6,-1.85,yc,0.85,'dark',0.02)); o.append(cyl(f'OpChp{j}',0.03,0.42,-2.1,yc,0.21,'metal'))
    o.append(empty(f'Op_{j:02d}',-2.1,yc,0.505))
for r_ in range(2):
    x=2.6+r_*0.75; o.append(box(f'OpRack{r_}',0.65,0.9,2.0,x,4.7,1.0,'dark',0.01))
    for l in range(9): o.append(box(f'OpLed{r_}{l}',0.5,0.02,0.05,x,4.24,0.35+l*0.18,'led' if (l+r_)%3 else 'ledb'))
o.append(box('OpPrinter',0.5,0.45,0.3,3.0,-4.6,0.9,'white',0.02)); o.append(box('OpPt',0.6,0.55,0.75,3.0,-4.6,0.375,'wood',0.01)); o+=plant('OpPl',3.1,1.0)
seatE=[x for x in o if x.type=='EMPTY']; meshes=[x for x in o if x.type!='EMPTY']
group('OpRoom',[join(meshes,'OpShell')]+seatE)

# ================= TOKOH: badan halus (Skin + Subdivision), sendi bisa digerakkan =================
def apply_mods(o):
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
    for md in list(o.modifiers): bpy.ops.object.modifier_apply(modifier=md.name)
def skinpath(name,pts,radii,matfn,mats,sub=1):
    me=bpy.data.meshes.new(name); me.from_pydata([Vector(p) for p in pts],[(i,i+1) for i in range(len(pts)-1)],[]); o=_new(name,me)
    md=o.modifiers.new('sk','SKIN');
    sv=o.data.skin_vertices[0].data
    for i,r in enumerate(radii): sv[i].radius=r
    sv[0].use_root=True
    s2=o.modifiers.new('ss','SUBSURF'); s2.levels=sub; s2.render_levels=sub
    apply_mods(o)
    for m in mats: o.data.materials.append(M[m])
    for p in o.data.polygons:
        c=p.center; p.material_index=mats.index(matfn(c)); p.use_smooth=True
    return o
def smoothsph(n,r,x,y,z,m,sc=(1,1,1),sub=1):
    o=sph(n,r,x,y,z,m,sc=sc,seg=20,ring=12); s=o.modifiers.new('ss','SUBSURF'); s.levels=sub; apply_mods(o)
    o.data.transform(Matrix.Diagonal((*sc,1))) if False else None
    for p in o.data.polygons: p.use_smooth=True
    return o
def cut_below(o,fn):
    bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.delete(bm,geom=[v for v in bm.verts if fn(v.co)],context='VERTS'); bm.to_mesh(o.data); bm.free()
def bake(o):
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
    bpy.ops.object.transform_apply(location=True,rotation=True,scale=True); return o
def jn(objs,name):
    objs=[bake(x) for x in objs]; o=join(objs,name)
    for p in o.data.polygons: p.use_smooth=True
    return o
def node(n,x,y,z,parent=None):
    # (x,y,z) adalah posisi dunia; disimpan relatif terhadap sendi induk
    e=bpy.data.objects.new(n,None); link(e); e.empty_display_size=0.05
    if parent:
        bpy.context.view_layer.update(); e.parent=parent; e.location=Vector((x,y,z))-parent.matrix_world.translation
    else: e.location=(x,y,z)
    return e
def attach(child,parent):
    bpy.context.view_layer.update(); mw=child.matrix_world.copy(); child.parent=parent; child.matrix_world=mw

def person(P,kind,adult=False,shirt='shirt',bottom='bottom',hair='hair'):
    # kind: L (laki-laki), P (perempuan), PJ (perempuan berjilbab). Menghadap -X. Origin di lantai.
    s=1.0
    if adult: H=dict(hip=0.88,th=0.42,sh=0.41,ft=0.055,tor=0.50,neck=0.07,head=0.112,sw=0.19,hw=0.095,ua=0.29,fa=0.26,rT=(0.13,0.18),rC=(0.12,0.195))
    else:     H=dict(hip=0.70,th=0.33,sh=0.32,ft=0.05,tor=0.38,neck=0.06,head=0.118,sw=0.148,hw=0.075,ua=0.215,fa=0.195,rT=(0.105,0.15),rC=(0.1,0.16))
    if adult and kind!='L': H.update(hip=0.84,th=0.40,sh=0.39,tor=0.47,sw=0.175,hw=0.092,ua=0.27,fa=0.245,rT=(0.13,0.185),rC=(0.115,0.18))
    hip=H['hip']; long_sleeve= adult or kind=='PJ'; long_bottom= adult or kind=='PJ'
    root=node(P,0,0,0); pel=node(P+'_Pelvis',0,0,hip,root)
    # badan
    tz=hip; T=H['tor']; rT,rC=H['rT'],H['rC']
    pts=[(0.0,0,tz-0.07),(0.0,0,tz+0.02),(0.01,0,tz+T*0.38),(0.0,0,tz+T*0.72),(0.005,0,tz+T*0.93),(0.01,0,tz+T+0.015),(0.0,0,tz+T+H['neck'])]
    rad=[(rT[0]*0.9,rT[1]*0.92),(rT[0],rT[1]),(rT[0]*0.86,rT[1]*0.86),(rC[0],rC[1]),(rC[0]*0.92,rC[1]*1.0),(0.06,0.075),(0.042,0.042)]
    waist=tz+0.04 if adult else tz+0.03
    def tmat(c):
        if c.z>tz+T+0.025: return 'skin'
        if c.z<waist: return bottom
        return shirt
    torso=skinpath(P+'_Torso',pts,rad,tmat,['skin',shirt,bottom],sub=2)
    parts=[torso]
    # kerah, dasi, ikat pinggang
    col=cyl(P+'Col',0.075 if not adult else 0.085,0.035,0.0,0,tz+T+0.01,shirt,seg=24,r2=0.06 if not adult else 0.068); parts.append(col)
    if not adult and kind!='PJ': parts.append(box(P+'Tie',0.012,0.045,0.16 if kind=='L' else 0.12,-rC[0]*0.98,0,tz+T*0.78,'tie',0.008))
    if kind=='L': belt=cyl(P+'Belt',rT[0]*1.02,0.035,0,0,waist+0.012,'shoe',seg=24); belt.scale=(1,rT[1]/rT[0]*1.02,1); parts.append(belt)
    tor=jn(parts,P+'_Body'); attach(tor,pel)
    # kepala
    hz=tz+T+H['neck']+H['head']*0.82; hd=node(P+'_Head',0,0,tz+T+H['neck']*0.5,pel); r=H['head']
    HP=[]; skull=sph(P+'Sk',r,0,0,hz,'skin',sc=(1.0,0.93,1.07),seg=32,ring=20); HP.append(skull)
    jaw=sph(P+'Jw',r*0.78,-r*0.12,0,hz-r*0.38,'skin',sc=(0.95,0.95,0.8),seg=24,ring=14); HP.append(jaw)
    for sd in (-1,1):
        ey=sd*r*0.36; ez=hz+r*0.06; ex=-r*0.86
        HP.append(sph(f'{P}Ew{sd}',r*0.17,ex,ey,ez,'white_eye',sc=(0.55,1,0.82),seg=16,ring=10))
        HP.append(sph(f'{P}Ei{sd}',r*0.11,ex-r*0.075,ey,ez-r*0.005,'eye',sc=(0.45,1,1),seg=14,ring=8))
        br=box(f'{P}Br{sd}',0.012,r*0.36,r*0.055,ex+r*0.02,ey,ez+r*0.27,'brow',0.006,rot=(math.radians(-8*sd),0,0)); HP.append(br)
        HP.append(sph(f'{P}Ck{sd}',r*0.15,-r*0.78,sd*r*0.5,hz-r*0.2,'cheek',sc=(0.3,1,0.7),seg=12,ring=8))
        if kind!='PJ': HP.append(sph(f'{P}Er{sd}',r*0.2,r*0.02,sd*r*0.92,hz,'skin',sc=(0.55,0.4,1),seg=14,ring=10))
    HP.append(sph(P+'No',r*0.13,-r*0.98,0,hz-r*0.12,'skin',sc=(1,0.8,0.9),seg=14,ring=10))
    HP.append(capsule(P+'Mo',(-r*0.88,-r*0.2,hz-r*0.42),(-r*0.88,r*0.2,hz-r*0.42),r*0.035,'lip',seg=10))
    if kind=='L':
        cap=sph(P+'Hr',r*1.08,r*0.06,0,hz+r*0.08,hair,sc=(1.0,0.97,0.92),seg=32,ring=20); cut_below(cap,lambda v:(v.z<-r*0.05 and v.x<r*0.2) or (v.x<-r*0.55 and v.z<r*0.5) or v.z<-r*0.55); HP.append(cap)
        fr=sph(P+'Fr',r*1.05,-r*0.15,0,hz+r*0.38,hair,sc=(0.92,0.98,0.52),seg=28,ring=14); cut_below(fr,lambda v:v.z<-r*0.05); HP.append(fr)
    elif kind=='P':
        cap=sph(P+'Hr',r*1.09,r*0.05,0,hz+r*0.06,hair,sc=(1.0,1.0,0.95),seg=32,ring=20); cut_below(cap,lambda v:(v.x<-r*0.62 and v.z<r*0.55) or (v.z<-r*0.85 and v.x<r*0.3)); HP.append(cap)
        if adult: HP.append(sph(P+'Bun',r*0.48,r*0.92,0,hz+r*0.25,hair,seg=20,ring=12))
        else:
            HP.append(capsule(P+'Pony',(r*0.98,0,hz+r*0.1),(r*1.15,0,hz-r*0.95),r*0.32,hair,seg=16)); HP.append(cyl(P+'Ti',r*0.2,r*0.16,r*1.0,0,hz+r*0.15,'red',seg=14,rot=(0,math.radians(75),0)))
        fr=sph(P+'Bg',r*1.05,-r*0.15,0,hz+r*0.4,hair,sc=(0.85,1.0,0.48),seg=28,ring=14); cut_below(fr,lambda v:v.z<-r*0.08); HP.append(fr)
    else:
        jcol='jilbab' if not adult else 'jilbabA'
        hood=sph(P+'Hd',r*1.17,r*0.06,0,hz+r*0.02,jcol,sc=(1,1,1.06),seg=48,ring=30)
        cut=sph(P+'Cu',r*0.8,-r*1.32,0,hz-r*0.12,jcol,sc=(1.0,0.98,1.25),seg=40,ring=24)
        md=hood.modifiers.new('cut','BOOLEAN'); md.operation='DIFFERENCE'; md.object=cut; md.solver='EXACT'; apply_mods(hood); bpy.data.objects.remove(cut)
        for p in hood.data.polygons: p.use_smooth=True
        HP.append(hood)
        dr=tube(P+'Dr',r*2.0 if adult else r*1.8,r*0.98,r*2.3 if adult else r*1.7,r*0.04,0,hz-r*1.95 if adult else hz-r*1.75,jcol); dr.scale=(0.8,1,1)
        HP.append(dr)
    head=jn(HP,P+'_HeadM'); attach(head,hd)
    # lengan
    sz=tz+T*0.9
    for sd,nm in ((1,'L'),(-1,'R')):
        sy=sd*H['sw']; shN=node(f'{P}_Shoulder{nm}',0,sy,sz,pel); elN=node(f'{P}_Elbow{nm}',0,sy*1.04,sz-H['ua'],shN)
        rr=0.052 if adult else 0.043
        def umat(c,ls=long_sleeve): return shirt if (ls or c.z>sz-H['ua']*0.62) else 'skin'
        ua=skinpath(f'{P}_UA{nm}',[(0,sy,sz+0.03),(0,sy*1.02,sz-H['ua']*0.5),(0,sy*1.04,sz-H['ua']-0.035)],[(rr*1.15,rr*1.15),(rr,rr*0.95),(rr*0.85,rr*0.85)],umat,[shirt,'skin']); attach(ua,shN)
        ez=sz-H['ua']; fz=ez-H['fa']
        def fmat(c,ls=long_sleeve): return shirt if (ls and c.z>fz+0.03) else 'skin'
        fa=skinpath(f'{P}_FA{nm}',[(0,sy*1.04,ez+0.025),(0,sy*1.04,ez-H['fa']*0.5),(0,sy*1.04,fz)],[(rr*0.85,rr*0.85),(rr*0.78,rr*0.72),(rr*0.62,rr*0.55)],fmat,[shirt,'skin'])
        hand=sph(f'{P}Hn{nm}',rr*0.95,-0.005,sy*1.04,fz-rr*1.0,'skin',sc=(0.75,0.45,1.15),seg=16,ring=10)
        th_=capsule(f'{P}Th{nm}',(-0.012,sy*1.04-sd*0.005,fz-rr*0.3),(-rr*0.9,sy*1.04-sd*0.012,fz-rr*0.95),rr*0.25,'skin',seg=10)
        fa=jn([fa,hand,th_],f'{P}_FAM{nm}'); attach(fa,elN)
    # kaki
    for sd,nm in ((1,'L'),(-1,'R')):
        hy=sd*H['hw']; hpN=node(f'{P}_Hip{nm}',0,hy,hip,pel); knz=hip-H['th']; knN=node(f'{P}_Knee{nm}',0,hy,knz,hpN)
        rt=0.085 if adult else 0.07
        def thmat(c):
            if long_bottom or kind!='L': return bottom
            return bottom if c.z>hip-H['th']*0.55 else 'skin'
        thR=[(rt*1.05,rt*1.08),(rt*0.92,rt*0.92),(rt*0.72,rt*0.72)] if (kind=='L' or adult) else [(rt*1.25,rt*1.3),(rt*1.15,rt*1.18),(rt*1.0,rt*1.0)]
        th=skinpath(f'{P}_TH{nm}',[(0,hy,hip+0.02),(0,hy,hip-H['th']*0.5),(0,hy,knz-0.045)],thR,thmat,[bottom,'skin']); attach(th,hpN)
        az=knz-H['sh']
        def shmat(c):
            if long_bottom: return bottom if not adult or kind!='L' else 'trouser' if bottom=='trouser' else bottom
            return 'sock' if c.z<az+0.09 else 'skin'
        shR=[(rt*0.74,rt*0.74),(rt*0.68,rt*0.66),(rt*0.5,rt*0.5)] if not long_bottom else [(rt*0.85,rt*0.85),(rt*0.8,rt*0.8),(rt*0.7,rt*0.7)]
        sh=skinpath(f'{P}_SH{nm}',[(0,hy,knz+0.035),(0,hy,knz-H['sh']*0.5),(0,hy,az)],shR,shmat,[bottom,'sock','skin'])
        fl=0.21 if adult else 0.17
        shoe=skinpath(f'{P}_Sh{nm}',[(0.035,hy,H['ft']*0.75),(-fl*0.45,hy,H['ft']*0.7),(-fl,hy,H['ft']*0.55)],[(0.045,0.042),(0.048,0.05),(0.04,0.045)],lambda c:'shoe',['shoe'])
        shoe.location.z=az-H['ft']-0.0; bake(shoe)
        leg=jn([sh,shoe],f'{P}_SHM{nm}'); attach(leg,knN)
    # rok (disembunyikan saat duduk)
    if kind!='L':
        L_=(H['th']+H['sh']*0.85) if long_bottom else H['th']*1.06
        sk=tube(P+'_SkirtM',H['rT'][1]*(1.3 if long_bottom else 1.25),H['rT'][1]*1.0,L_,0,0,hip-L_/2+0.03,bottom); sk.scale=(0.8,1,1); bake(sk)
        for p in sk.data.polygons: p.use_smooth=True
        skN=node(P+'_Skirt',0,0,hip,pel); attach(sk,skN)
    ROOT[P]=root
    return root

person('Kid_L','L'); person('Kid_P','P'); person('Kid_PJ','PJ',bottom='bottom')
person('Adult_L','L',adult=True,shirt='shirtA',bottom='trouser',hair='hairA')
person('Adult_P','P',adult=True,shirt='shirtA',bottom='skirtA',hair='hairA')
person('Adult_PJ','PJ',adult=True,shirt='shirtA',bottom='skirtA',hair='hairA')
# ================= LUAR RUANG =================
T1=[cyl('Trunk',0.11,1.6,0,0,0.8,'trunk',seg=10,r2=0.08), ico('F1',0.95,0,0,2.1,'leaf',2,(1,1,0.9)), ico('F2',0.7,0.45,0.25,2.75,'leaf2',2), ico('F3',0.6,-0.4,-0.3,2.6,'leaf',2)]
t=join(T1,'TreeM'); group('Tree',[t])
B=[box('BSeat',1.6,0.45,0.06,0,0,0.45,'wood',0.01),box('BBack',1.6,0.06,0.35,0,0.22,0.75,'wood',0.01)]
for x in (-0.7,0.7): B.append(box(f'BL{x}',0.06,0.45,0.45,x,0,0.22,'dark',0.005))
group('Bench',[join(B,'BenchM')])
P_=[box('PlBox',1.6,0.6,0.5,0,0,0.25,'pot',0.02)]
for i,x in enumerate((-0.5,0,0.5)): P_.append(ico(f'Bush{i}',0.32,x,0,0.62,'leaf2' if i%2 else 'leaf',1,(1,1,0.85)))
group('Planter',[join(P_,'PlanterM')])
F=[cyl('Pole',0.04,7.0,0,0,3.5,'metal',seg=12),sph('Knob',0.07,0,0,7.05,'metal'),cyl('PBase',0.35,0.3,0,0,0.15,'pot',seg=24)]
pole=join(F,'PoleM')
fr=box('FlagRed',0.02,1.5,0.5,0,0.78,6.55,'red'); fw=box('FlagWhite',0.02,1.5,0.5,0,0.78,6.05,'white')
flag=join([fr,fw],'Flag')
group('Flagpole',[pole,flag])
L=[cyl('LPole',0.05,3.2,0,0,1.6,'dark',seg=12),box('LHead',0.5,0.2,0.08,0.2,0,3.2,'dark',0.01),box('LGlow',0.42,0.14,0.02,0.2,0,3.155,'white')]
group('Lamp',[join(L,'LampM')])
# papan nama sekolah (teks digambar di Three.js)
SG=[box('SignPanel',3.4,0.2,1.0,0,0,1.3,'accent',0.03),box('SignFace',3.2,0.02,0.82,0,-0.105,1.3,'white'),box('SignLegL',0.12,0.12,0.9,-1.4,0,0.45,'dark'),box('SignLegR',0.12,0.12,0.9,1.4,0,0.45,'dark'),box('SignBase',3.6,0.5,0.15,0,0,0.075,'pot',0.02)]
sg=join(SG[:1]+SG[2:],'SignM'); sf=SG[1]; sf.name='SignFace'
group('Sign',[sg,sf])

bpy.ops.export_scene.gltf(filepath='/home/claude/siaptka/public/3d/sekolah.glb',export_format='GLB',export_apply=True,export_yup=True,use_selection=False,export_extras=False,export_cameras=False,export_lights=False)
import os; print('GLB',os.path.getsize('/home/claude/siaptka/public/3d/sekolah.glb'))
