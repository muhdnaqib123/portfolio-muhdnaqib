import bpy,math,sys,random
from mathutils import Vector
import os
I=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';S=I+'render/'  # letak Federo.ttf (Google Fonts) di sini; hasil PNG masuk ke render/aset/
mods,skala,spp=sys.argv[1].split(','),float(sys.argv[2]),int(sys.argv[3]);K0=None
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;C=bpy.context
K0=bpy.data.objects.new('K0',None);sc.collection.objects.link(K0);sc.render.use_persistent_data=True
sc.render.engine='CYCLES';sc.cycles.samples=spp;sc.cycles.use_denoising=True;sc.cycles.max_bounces=6;sc.render.resolution_x=780;sc.render.resolution_y=1688;sc.render.resolution_percentage=int(skala*100);sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.view_settings.exposure=.55
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);sc.collection.objects.link(co);co.location=(0,0,14);cam.sensor_fit='VERTICAL';cam.angle=2*math.atan(4.22/14);sc.camera=co
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;bg=[n for n in w.node_tree.nodes if n.type=='BACKGROUND'][0];bg.inputs[0].default_value=(.02,.035,.04,1);bg.inputs[1].default_value=.6
def mat(n,col,metal=1,rough=.35,var=.2,bump=.05,sk=30,aniso=0,streak=None,kotor=.0,emit=None):
    m=bpy.data.materials.new(n);m.use_nodes=True;N=m.node_tree.nodes;L=m.node_tree.links;b=[q for q in N if q.type=='BSDF_PRINCIPLED'][0]
    b.inputs['Base Color'].default_value=(*col,1);b.inputs['Metallic'].default_value=metal
    tc=N.new('ShaderNodeTexCoord');tc.object=K0;mp=N.new('ShaderNodeMapping');L.new(tc.outputs['Object'],mp.inputs[0])
    if streak:mp.inputs['Scale'].default_value=streak
    nz=N.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=sk;nz.inputs['Detail'].default_value=8;L.new(mp.outputs[0],nz.inputs['Vector'])
    big=N.new('ShaderNodeTexNoise');big.inputs['Scale'].default_value=1.7;big.inputs['Detail'].default_value=6;L.new(tc.outputs['Object'],big.inputs['Vector'])
    mx=N.new('ShaderNodeMath');mx.operation='MULTIPLY';L.new(nz.outputs[0],mx.inputs[0]);L.new(big.outputs[0],mx.inputs[1])
    mr=N.new('ShaderNodeMapRange');mr.inputs[1].default_value=.12;mr.inputs[2].default_value=.42;mr.inputs[3].default_value=max(.05,rough-var);mr.inputs[4].default_value=rough+var;L.new(mx.outputs[0],mr.inputs[0]);L.new(mr.outputs[0],b.inputs['Roughness'])
    if kotor:
        r=N.new('ShaderNodeMapRange');r.inputs[1].default_value=.42;r.inputs[2].default_value=.62;L.new(big.outputs[0],r.inputs[0]);k=N.new('ShaderNodeMix');k.data_type='RGBA';k.inputs[6].default_value=(*col,1);k.inputs[7].default_value=(*[c*(1-kotor) for c in col],1);L.new(r.outputs[0],k.inputs[0]);L.new(k.outputs[2],b.inputs['Base Color'])
    bp=N.new('ShaderNodeBump');bp.inputs['Strength'].default_value=bump;bp.inputs['Distance'].default_value=.02;L.new(nz.outputs[0],bp.inputs['Height']);L.new(bp.outputs[0],b.inputs['Normal'])
    if aniso:
        b.inputs['Anisotropic'].default_value=aniso;t=N.new('ShaderNodeTangent');t.direction_type='RADIAL';t.axis='Z';L.new(t.outputs[0],b.inputs['Tangent'])
    if emit:b.inputs['Emission Color'].default_value=(*emit[0],1);b.inputs['Emission Strength'].default_value=emit[1]
    return m
PLAT=mat('plat',(.045,.066,.066),.92,.42,.16,.16,60,kotor=.45);TUA=mat('tua',(.016,.02,.02),.85,.36,.12,.08,90)
TEM=mat('tembaga',(.62,.35,.11),1,.29,.14,.07,45,kotor=.5);TEMP=mat('tembagaPusar',(.62,.36,.12),1,.3,.1,.03,80,aniso=.75,kotor=.35);KELI=mat('keluli',(.34,.36,.36),1,.28,.1,.03,90,aniso=.8,kotor=.3)
BAL=mat('baldu',(.10,.006,.010),0,.95,.04,.5,190);PUT=mat('gading',(.86,.78,.58),0,.55,.1,.0,40)
def sudah(o,m,bev=0,seg=3,smooth=True):
    o.data.materials.append(m)
    if bev:
        q=o.modifiers.new('b','BEVEL');q.width=bev;q.segments=seg;q.limit_method='ANGLE';q.angle_limit=.6
    if smooth:
        for p in o.data.polygons:p.use_smooth=True
        n=o.modifiers.new('n','WEIGHTED_NORMAL') if bev else None
        if n:n.keep_sharp=True
    return o
def kot(x,y,z,a,b,c,m,bev=.02,p=None):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z));o=C.object;o.scale=(a,b,c);bpy.ops.object.transform_apply(location=False,rotation=False);o.parent=p;return sudah(o,m,bev)
def sil(x,y,z,r,h,m,bev=.02,v=160,p=None):
    bpy.ops.mesh.primitive_cylinder_add(vertices=v,radius=r,depth=h,location=(x,y,z));o=C.object;o.parent=p;return sudah(o,m,bev)
def gel(x,y,z,R,r,m,p=None):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,major_segments=200,minor_segments=24,location=(x,y,z));o=C.object;o.parent=p;return sudah(o,m)
def gerigi(x,y,z,r,h,n,d,m,p=None):
    vs=[];N=n*4
    for zz in(-h/2,h/2):
        for i in range(N):
            a=2*math.pi*i/N;q=r-(d if i%4 in(2,3) else 0);vs.append((q*math.cos(a),q*math.sin(a),zz))
    f=[(i,(i+1)%N,N+(i+1)%N,N+i) for i in range(N)]+[tuple(range(N,2*N)),tuple(reversed(range(N)))]
    me=bpy.data.meshes.new('g');me.from_pydata(vs,[],f);me.update();o=bpy.data.objects.new('g',me);sc.collection.objects.link(o);o.location=(x,y,z);o.parent=p;return sudah(o,m,.012,2,False)
fnt=bpy.data.fonts.load(S+'Federo.ttf')
def tulis(t,x,y,z,s,m,rot=0,p=None,ex=.004):
    c=bpy.data.curves.new('t','FONT');c.body=t;c.font=fnt;c.size=s;c.align_x='CENTER';c.align_y='CENTER';c.extrude=ex;o=bpy.data.objects.new('t',c);sc.collection.objects.link(o);o.location=(x,y,z);o.rotation_euler[2]=rot;c.materials.append(m);o.parent=p;return o
def lampu(loc,ke,saiz,kuasa,warna,sy=None):
    l=bpy.data.lights.new('l','AREA');l.energy=kuasa;l.color=warna;l.size=saiz
    if sy:l.shape='RECTANGLE';l.size_y=sy
    o=bpy.data.objects.new('l',l);sc.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(ke)-Vector(loc)).to_track_quat('-Z','Y').to_euler();return o
def suluh(loc,ke,kuasa,sudut,warna=(1,.72,.40),lembut=.7,jej=.12):
    l=bpy.data.lights.new('s','SPOT');l.energy=kuasa;l.color=warna;l.spot_size=sudut;l.spot_blend=lembut;l.shadow_soft_size=jej;o=bpy.data.objects.new('s',l);sc.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(ke)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
def foto(f,x,y,z,w,h,emit=.0,rot=(0,0,0),p=None):
    im=bpy.data.images.load(f);bpy.ops.mesh.primitive_plane_add(size=1,location=(x,y,z));o=C.object;o.scale=(w,h,1);o.rotation_euler=rot;o.parent=p;m=bpy.data.materials.new('f');m.use_nodes=True;N=m.node_tree.nodes;L=m.node_tree.links;b=[q for q in N if q.type=='BSDF_PRINCIPLED'][0];t=N.new('ShaderNodeTexImage');t.image=im;L.new(t.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.38;b.inputs['Coat Weight'].default_value=.25
    if emit:L.new(t.outputs[0],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=emit
    o.data.materials.append(m)
    iw,ih=im.size;r=(iw/ih)/(w/h);uv=o.data.uv_layers[0].data
    for q in uv:
        u,v=q.uv
        if r>1:u=.5+(u-.5)/r
        else:v=.5+(v-.5)*r
        q.uv=(u,v)
    return o
def rivet(x,y,z=0,r=.075,m=None):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,segments=32,ring_count=16,location=(x,y,z));o=C.object;o.scale=(1,1,.55);sudah(o,m or TEM);sil(x,y,z,r*1.35,.03,TUA,.008,48)

random.seed(4)
def render(f,x0,x1,y0,y1,ppu,sp=None):
    """kawasan dalam unit dunia pada z=0; kamera sama untuk semua, jadi setiap lapisan sepadan"""
    ppu*=skala;W,H=round(2*X_W*ppu),round(8.44*ppu);sc.render.resolution_x=W;sc.render.resolution_y=H;sc.render.resolution_percentage=100
    sc.render.use_border=True;sc.render.use_crop_to_border=True;sc.render.border_min_x=x0/(2*X_W)+.5;sc.render.border_max_x=x1/(2*X_W)+.5;sc.render.border_min_y=y0/8.44+.5;sc.render.border_max_y=y1/8.44+.5
    if sp:sc.cycles.samples=sp
    sc.render.filepath=S+'aset/'+f;sc.render.image_settings.file_format='PNG';bpy.ops.render.render(write_still=True);print('SIAP',f,flush=True)
X_W=6;X,T,B=1.68,2.18,-.12;cy=(T+B)/2;D=.75
ada=lambda *a:any(m in mods for m in a)
pecah=lambda t:[m for m in mods if m.startswith(t)]
def lampuPanel():
    suluh((.6,3.4,5.2),(0,.9,-.3),900,.62);suluh((-1.2,2.6,7),(0,-1.9,.3),520,.62,(1,.76,.48),1)
    lampu((-5,1,4),(0,-2,0),1.2,130,(.45,.75,.85),6);lampu((4.5,-2,3),(0,-3,.3),.7,90,(1,.62,.3),5);lampu((0,7,4),(0,2,0),5,55,(.5,.72,.8),.8)
if ada('panel','dail','tutup') or pecah('isi-'):
    lampuPanel()
    kot(0,(4.6+T)/2,-.2,18,4.6-T,.4,PLAT,.03);kot(0,(B-5)/2,-.2,18,5+B,.4,PLAT,.03)
    for s in(-1,1):kot(s*(X+9)/2,cy,-.2,9-X,T-B,.4,PLAT,0)
    kot(0,cy,-D-.03,2*X,T-B,.05,BAL,0);kot(0,T+.02,-D/2,2*X,.05,D,BAL,0);kot(0,B-.02,-D/2,2*X,.05,D,BAL,0)
    for s in(-1,1):kot(s*(X+.02),cy,-D/2,.05,T-B,D,BAL,0)
    for y in(T+.045,B-.045):kot(0,y,.03,2*X+.26,.13,.14,TEM,.035)
    for s in(-1,1):kot(s*(X+.045),cy,.03,.13,T-B+.2,.14,TEM,.035)
    for x in(-1.80,1.80):
        for y in(3.98,2.46,-.42):rivet(x,y,0,.06)
    # sisi panel untuk skrin lebar: palang selak dan jalur rivet
    for s in(-1,1):
        kot(s*2.75,0,.02,.07,9.4,.06,TEM,.02);kot(s*5.3,0,.02,.07,9.4,.06,TEM,.02)
        for y in(3.1,1.0,-1.1,-3.2):
            o=sil(s*4.02,y,.16,.17,2.1,KELI,.03,96);o.rotation_euler=(0,math.pi/2,0)
            for q in(-.72,.72):kot(s*4.02+q,y,.12,.26,.62,.34,TUA,.05);rivet(s*4.02+q,y+.23,.29,.035);rivet(s*4.02+q,y-.23,.29,.035)
        for k in range(12):rivet(s*2.98,3.96-k*.72,0,.045);rivet(s*5.07,3.96-k*.72,0,.045)
    for s in(-1,1):suluh((s*3,4.5,6),(s*4,0,0),420,.7,(1,.74,.44),1,.6)
    Y=-3.42;d=bpy.data.objects.new('d',None);sc.collection.objects.link(d);d.location=(0,Y,0);r=bpy.data.objects.new('r',None);sc.collection.objects.link(r);r.parent=d
    gel(0,0,.02,2.63,.075,TEM,d);sil(0,0,.05,2.56,.14,TUA,.03,200,d);gerigi(0,0,.2,2.5,.32,120,.05,TEMP,r);sil(0,0,.37,2.38,.05,TEMP,.02,200,d);sil(0,0,.405,2.28,.05,TUA,.015,200,d);gel(0,0,.42,1.5,.035,TEM,d)
    gerigi(0,0,.62,1.36,.42,60,.06,KELI,r);sil(0,0,.84,1.27,.05,KELI,.02,200,d);gel(0,0,.86,1.02,.03,TEM,d);sil(0,0,.88,.55,.10,TEMP,.03,120,d)
    me=bpy.data.meshes.new('p');me.from_pydata([(-.11,-.70,.48),(.11,-.70,.48),(0,-.98,.48),(-.11,-.70,.02),(.11,-.70,.02),(0,-.98,.02)],[],[(2,1,0),(0,1,4,3),(1,2,5,4),(2,0,3,5)]);me.update();o=bpy.data.objects.new('p',me);sc.collection.objects.link(o);sudah(o,mat('merah',(.55,.02,.02),.3,.3,.1,0),.012,2,False)
    if ada('panel'):render('panel.png',-6,6,-4.22,4.22,200)
    if ada('dail'):
        for i in range(12):r.rotation_euler[2]=math.radians(i*.5);render(f'dail-{i:02d}.png',-2.76,2.76,-4.22,-.66,200)
        r.rotation_euler[2]=0
    alas=set(sc.objects)
    def kosong():
        for o in list(sc.objects):
            if o not in alas:bpy.data.objects.remove(o,do_unlink=True)
    EMAS=mat('emas',(.95,.60,.17),1,.25,.05,.012,40);KROM=mat('krom',(.72,.72,.70),1,.16,.07,.02,60);HIT=mat('hitam',(.012,.012,.014),0,.18,.06,.02,60);GAD=mat('gad',(.80,.68,.46),0,.26,.08,.03,30);KAYU=mat('kayu',(.10,.035,.012),0,.32,.1,.15,9,streak=(1,8,1));DAK=mat('dakwat',(.03,.018,.008),0,.6,.1,0)
    def lathe(pts,x,y,z,m,s=1):
        V=96;vs=[(rr*s*math.cos(2*math.pi*i/V),yy*s,rr*s*math.sin(2*math.pi*i/V)) for rr,yy in pts for i in range(V)];f=[(k*V+i,(k+1)*V+i,(k+1)*V+(i+1)%V,k*V+(i+1)%V) for k in range(len(pts)-1) for i in range(V)]+[tuple((len(pts)-1)*V+i for i in reversed(range(V)))]
        me=bpy.data.meshes.new('l');me.from_pydata(vs,[],f);me.update();o=bpy.data.objects.new('l',me);sc.collection.objects.link(o);o.location=(x,y,z);return sudah(o,m)
    lantai=B+.005
    for m in pecah('isi-'):
        kosong();n=m[4:]
        if n=='bingkai':
            l,t,q,z=2.90,1.63,.075,-.36
            for y in(t/2+q/2,-t/2-q/2):kot(0,cy-.04+y,z,l+2*q,q,.12,TEMP,.02)
            for s in(-1,1):kot(s*(l/2+q/2),cy-.04,z,q,t+.02,.12,TEMP,.02)
            kot(0,cy-.04,z-.03,l+.02,t+.02,.03,HIT,0)
        elif n=='portal':
            suluh((-.6,2.6,3.6),(0,.5,-.35),160,.7,(1,.8,.5),.8,.3)
            def bar(tx,x,y,z=-.36,w=.99,hh=.50,dd=.40,yaw=0):
                a,b=w/2,w/2*.86;p,q=dd/2,dd/2*.8;v=[(-a,0,p),(a,0,p),(a,0,-p),(-a,0,-p),(-b,hh,q),(b,hh,q),(b,hh,-q),(-b,hh,-q)];me=bpy.data.meshes.new('b');me.from_pydata(v,[],[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]);me.update();o=bpy.data.objects.new('b',me);sc.collection.objects.link(o);o.location=(x,y,z);o.rotation_euler[1]=yaw;sudah(o,EMAS,.028,4)
                t=tulis(tx,0,hh*.48,(p+q)/2+.012,.25 if len(tx)<6 else .185,DAK,0,o);t.rotation_euler[0]=-math.atan((p-q)/hh)
            for k,(tx,x,y,yw) in enumerate((('GPT',-1.02,0,.05),('Qwen',0,0,-.03),('GLM',1.02,0,-.04),('Kimi',-.51,.505,-.04),('MiMo',.51,.505,.05),('DeepSeek',0,1.01,.02))):bar(tx,x,lantai+y,yaw=yw)
        elif n=='autopost':
            x,y,z=0,lantai+.98,-.4;suluh((-.8,2.4,3.6),(0,.9,-.4),110,.6,(1,.82,.56),.8,.3)
            o=sil(x,y,z,.80,.42,TEMP,.06);gel(x,y,z+.22,.76,.05,EMAS);sil(x,y,z+.2,.72,.03,mat('muka',(.62,.52,.34),0,.5,.1,.02),0)
            for i in range(12):
                a=math.pi/2-i*math.pi/6;tulis(str(i or 12),x+.57*math.cos(a),y+.57*math.sin(a),z+.222,.155,DAK)
            for i in range(60):
                a=i*math.pi/30;o=kot(x+.685*math.cos(a),y+.685*math.sin(a),z+.22,.03 if i%5 else .05,.007 if i%5 else .016,.004,DAK,0);o.rotation_euler[2]=a
            for a,L,wd in((math.pi/2-8*math.pi/6,.36,.034),(math.pi/2,.52,.022)):o=kot(x+math.cos(a)*L/2,y+math.sin(a)*L/2,z+.24,L,wd,.012,HIT,.004);o.rotation_euler[2]=a
            sil(x,y,z+.25,.045,.03,EMAS,.01)
            for s in(-1,1):
                bpy.ops.mesh.primitive_uv_sphere_add(radius=.27,segments=64,ring_count=32,location=(x+s*.46,y+.83,z));o=C.object;o.scale=(1,.62,1);o.rotation_euler[2]=-s*.5;sudah(o,EMAS)
                o=sil(x+s*.52,y-.80,z,.05,.36,EMAS,.015,48);o.rotation_euler=(math.pi/2,0,s*.45)
            gel(x,y+1.0,z,.12,.022,EMAS)
        elif n=='elevenlabs':
            suluh((.9,2.6,3.6),(0,1,-.4),120,.6,(1,.84,.6),.8,.3);x,z=0,-.4
            lathe([(.62,0),(.62,.05),(.55,.10),(.2,.16),(.09,.22),(.07,.42)],x,lantai,z,KROM);cx0,cy0=x,lantai+1.22
            def kaps(a,b,dz,m,y0,h,bv):
                kot(cx0,y0,z,a,h,dz,m,bv)
            for i in range(19):
                t=(i-9)/9.6;w=.50*(1-abs(t)**2.5)**(1/2.5);yy=cy0+t*.80;kot(cx0,yy,z,2*w,.040,.62*(.55+.45*w/.5),KROM,.016)
            for i in range(26):
                t=(i-12.5)/13.4;w=.46*(1-abs(t)**2.5)**(1/2.5);kot(cx0,cy0+t*.78,z,2*w,.062,.56*(.55+.45*w/.46),HIT,.0)
            for xx in(-.2,0,.2):
                for i in range(23):
                    t=(i-11)/12;w=(1-abs(t)**2.5)**(1/2.5);kot(cx0+xx*(.5+.5*w),cy0+t*.80,z+.30*(.55+.45*w),.052 if xx==0 else .03,.075,.05,KROM,.012)
            kot(cx0,cy0-.05,z+.02,1.05,.09,.66,TEMP,.03)
        elif n=='vps':
            suluh((-.9,2.6,3.6),(0,1,-.4),90,.6,(.9,.9,.85),.8,.3);H=mat('hijau',(.1,1,.3),0,.4,.1,0,emit=((.05,1,.18),3));A=mat('ambar',(1,.5,.1),0,.4,.1,0,emit=((1,.30,.02),3));G=mat('grafit',(.05,.055,.06),.9,.34,.1,.05,80)
            for s in(-1,1):kot(s*1.27,lantai+1.02,-.36,.10,2.04,.5,TEMP,.02)
            for k in range(5):
                y=lantai+.22+k*.40;kot(0,y,-.38,2.42,.36,.46,G,.02)
                for i in range(20):kot(-.98+i*.066,y,-.145,.030,.22,.012,HIT,.006)
                for i in range(6):sil(.52+i*.075,y+.07,-.145,.018,.02,[H,H,A,H,H,A][(i+k*2)%6] if (i+k)%4 else HIT,.003,24)
                kot(.72,y-.07,-.143,.40,.05,.012,HIT,.005);sil(1.10,y,-.135,.055,.04,EMAS,.01,48)
                for q in(-.13,.13):sil(-1.12,y+q,-.142,.022,.02,EMAS,.004,24)
        elif n=='makmal':
            suluh((-.9,2.6,3.6),(0,.7,-.4),130,.6,(1,.8,.52),.8,.3)
            for i in range(8):
                for k in range(2):kot(-1.47+i*.42,lantai+.05,-.18-k*.40,.42,.10,.40,GAD if (i+k)%2 else KAYU,.006)
            y=lantai+.10;PA=[(.19,0),(.19,.05),(.15,.09),(.16,.12),(.09,.20),(.065,.34),(.12,.38),(.12,.41),(.06,.43),(.11,.49),(.125,.55),(.10,.62),(.04,.66),(0.001,.665)]
            KI=[(.24,0),(.24,.07),(.19,.12),(.20,.16),(.12,.26),(.085,.62),(.17,.70),(.17,.74),(.10,.77),(.12,.84),(.17,1.06),(.15,1.10),(.05,1.15),(.001,1.16)];RO=[(.22,0),(.22,.06),(.18,.11),(.19,.15),(.13,.23),(.11,.50),(.17,.56),(.19,.60),(.19,.78),(.14,.78),(.14,.70),(.001,.70)]
            lathe(KI,.12,y,-.40,GAD,1.25);kot(.12,y+1.54,-.40,.045,.20,.045,GAD,.01);kot(.12,y+1.55,-.40,.13,.045,.045,GAD,.01)
            lathe(RO,-.72,y,-.42,HIT,1.25);lathe(PA,-1.20,y,-.22,GAD,1.15);lathe(PA,-.30,y,-.20,HIT,1.15);lathe(PA,.72,y,-.22,HIT,1.15);lathe(RO,1.20,y,-.45,GAD,1.2)
        render(m+'.png',-X,X,B,T,300)
    if ada('tutup'):
        kosong()
        for s in(-1,1):
            kot(s*X/2,cy,-.10,X-.006,T-B,.1,PLAT,.012);kot(s*(X/2),cy,-.045,X-.36,T-B-.36,.03,TUA,.02)
            for y in(T-.09,B+.09):
                for k in range(6):rivet(s*(.14+k*.28),y,-.05,.028)
            for k in range(5):kot(s*X/2,cy-.72+k*.36,-.02,X-.56,.07,.04,KELI,.02)
            kot(s*.05,cy,-.03,.07,T-B-.05,.05,TEM,.015)
        render('tutup.png',-X,X,B,T,300)
if pecah('buka'):
    R=1.36;cx,cy=-.47,-.75
    dn=kot(0,0,-.3,16,11,.6,PLAT,0);bpy.ops.mesh.primitive_cylinder_add(vertices=200,radius=R,depth=3,location=(cx,cy,0));p=C.object;p.hide_render=True;q=dn.modifiers.new('x','BOOLEAN');q.object=p;q.operation='DIFFERENCE';q.solver='EXACT'
    gel(cx,cy,.02,R+.09,.11,TEMP);gel(cx,cy,.01,R+.34,.035,TEM);gel(cx,cy,-.45,R-.03,.05,KELI)
    for i in range(20):
        a=i/20*6.283+.15;rivet(cx+math.cos(a)*(R+.23),cy+math.sin(a)*(R+.23),.0,.045,KELI)
    bpy.ops.mesh.primitive_cylinder_add(vertices=160,radius=R+.02,depth=1.0,end_fill_type='NOTHING',location=(cx,cy,-1.0));sudah(C.object,KELI)
    Z=-4.6;kot(cx,cy,Z-.25,9,9,.1,TUA,0);nx,ny=.62,.44
    for i in range(-5,6):
        for j in range(-6,7):
            x,y=cx+i*nx,cy+j*ny
            if abs(i)<=1 and abs(j)<=2:continue
            kot(x,y,Z+random.uniform(-.01,.01),nx-.035,ny-.035,.16,TEMP,.018);sil(x+.18,y,Z+.10,.042,.05,TUA,.008,32);kot(x-.08,y+.03,Z+.085,.22,.11,.012,PUT,.002)
    kot(cx,cy-2.35,-3,8,.1,4,TUA,0)
    for s in(-1,1):kot(cx+s*2.6,cy,-3,.1,6,4,TEMP,0)
    w_,h_=1.12,1.36;kot(cx,cy+.02,Z+.03,w_+.26,h_+.26,.14,TEM,.05);kot(cx,cy+.02,Z+.12,w_+.10,h_+.10,.06,TUA,.02);foto(I+'danial.jpg',cx,cy+.02,Z+.16,w_,h_,.05)
    for k,(x,y) in enumerate(((-1.0,0),(-.35,0),(.35,0),(1.0,0),(-.68,.24),(0,.24),(.68,.24))):kot(cx+x*.92,cy-1.62+y*.9,-3.3,.56,.2,.34,TEM,.04)
    e=bpy.data.objects.new('e',None);sc.collection.objects.link(e);e.location=(cx+R+.12,cy,.12)
    ex=-R-.12
    sil(ex,0,.2,R+.05,.36,KELI,.05,200,e);sil(ex,0,-.06,R-.09,.3,KELI,.05,200,e);sil(ex,0,-.26,R-.35,.12,TUA,.03,200,e);gel(ex,0,-.3,R-.5,.04,TEM,e)
    for i in range(16):
        a=i/16*6.283;o=sil(ex+math.cos(a)*(R-.02),math.sin(a)*(R-.02),-.06,.085,.42,TEMP,.02,48,e);o.rotation_euler=(0,math.pi/2,a)
    # muka depan pintu: gelang, rivet dan roda pusing
    gel(ex,0,.38,R-.12,.04,TEM,e);sil(ex,0,.39,R-.42,.05,PLAT,.02,200,e);gel(ex,0,.41,R-.42,.03,TEM,e)
    for i in range(18):
        a=i/18*6.283;o=sil(ex+math.cos(a)*(R-.27),math.sin(a)*(R-.27),.39,.045,.05,TEM,.015,32,e)
    rd=bpy.data.objects.new('rd',None);sc.collection.objects.link(rd);rd.parent=e;rd.location=(ex,0,.62);gel(0,0,0,.62,.055,TEMP,rd);sil(0,0,-.08,.17,.34,TEMP,.04,96,rd)
    for i in range(5):
        a=i/5*6.283+.314;o=sil(math.cos(a)*.40,math.sin(a)*.40,0,.034,.80,TEMP,.01,48,rd);o.rotation_euler=(0,math.pi/2,a);bpy.ops.mesh.primitive_uv_sphere_add(radius=.075,segments=32,ring_count=16,location=(math.cos(a)*.82,math.sin(a)*.82,0));q=C.object;q.parent=rd;sudah(q,TEMP)
    for y in(1.0,-1.0):sil(cx+R+.16,cy+y,.16,.13,.62,TEM,.03,64).rotation_euler=(math.pi/2,0,0)
    lampu((cx,cy+1.9,-2.6),(cx,cy-.3,-4.6),2.2,120,(1,.66,.28));lampu((cx,cy-1.6,-1.7),(cx,cy+.2,-4.6),1.5,36,(1,.7,.35));suluh((.5,3.6,6),(-.2,-.3,-2),620,.55,(1,.78,.5),1);lampu((-5,2,4),(0,0,0),1.2,120,(.45,.75,.85),6);lampu((-2.5,1.5,6),(1.2,-.7,1.2),1.6,210,(1,.74,.46));lampu((1.5,5,4),(1.2,0,1),2,80,(.5,.75,.85))
    suluh((-1.6,1.6,7),(cx,cy,.4),430,.40,(1,.80,.55),.9,.8)
    def pose(k):
        k=k*23/39;a=min(1,k/8);rd.rotation_euler[2]=-2.5*(a*a*(3-2*a));b=max(0,(k-6)/17);e.rotation_euler[1]=math.radians(107*(b*b*(3-2*b)))
    if ada('buka-uji'):
        for k in(0,12,16):pose(k);render(f'uji-buka{k}.png',-3,3,-4.22,4.22,60)
    if ada('buka-akhir'):pose(39);render('buka-akhir.png',-3,3,-4.22,4.22,200)
    if ada('buka'):
        for k in range(40):pose(k);render(f'buka-{k:02d}.png',-3,3,-4.22,4.22,125)
