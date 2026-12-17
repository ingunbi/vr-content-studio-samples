import * as THREE from '../../vendor/three.module.js';
import {createRoute,ports,lanes,tide} from './route.mjs';
import {reviewPlan,decodePlan} from './chart-model.mjs';
import {batchStaticMeshes} from '../static-meshes.mjs';

const waterY=-.13, expressMinutes=12;
const mailStops=['bell','east'];
const paint = color=>new THREE.MeshStandardMaterial({color,roughness:.85,flatShading:true});
function solid(parent,geo,mat,x,y,z){
  const mesh=new THREE.Mesh(geo,mat);mesh.position.set(x,y,z);parent.add(mesh);return mesh;
}
function box(p,mat,x,y,z,w,h,d){return solid(p,new THREE.BoxGeometry(w,h,d),mat,x,y,z);}
function cone(p,mat,x,y,z,r,h,n){return solid(p,new THREE.ConeGeometry(r,h,n),mat,x,y,z);}
function drum(p,mat,x,y,z,t,b,h,n=12){return solid(p,new THREE.CylinderGeometry(t,b,h,n),mat,x,y,z);}
function group(p,x=0,y=0,z=0){const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g;}
function rng(seed){return ()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);}

export function build(api) {
  const {root,scene,camera,rig}=api,route=createRoute(),rand=rng(8062);
  scene.background=new THREE.Color(0x9ed3da);scene.fog=new THREE.FogExp2(0xb5dce1,.027);
  scene.add(new THREE.HemisphereLight(0xfff1cc,0x94bdbd,2.3));
  const sun=new THREE.DirectionalLight(0xffe1b3,2.6);sun.position.set(-6,8,4);scene.add(sun);
  const stone=paint(0x617e80),stone2=paint(0xa7a39a),grass=paint(0x80b086),sand=paint(0xe0c697);
  const cream=paint(0xffe1ad),red=paint(0xb75236),slate=paint(0x35555e),wood=paint(0xa56e43);
  const dark=paint(0x243f4b),pine=paint(0x43785d),leaf=paint(0x599d77),teal=paint(0x288484),yellow=paint(0xffbe54);
  const seaMaterial=new THREE.ShaderMaterial({uniforms:{clock:{value:0}},vertexShader:
    'varying vec3 spot; void main(){vec4 p=modelMatrix*vec4(position,1.);spot=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader:'varying vec3 spot; uniform float clock; void main(){float a=sin(spot.z*12.+sin(spot.x*2.1+clock*.3)*.8+clock*1.4);float b=sin(spot.x*4.9-spot.z*3.3+clock*.7);float ripple=smoothstep(.79,.98,a*b);vec3 c=mix(vec3(.045,.33,.40),vec3(.12,.48,.52),.5+.5*sin(spot.x*.7+spot.z*.55));c+=vec3(.10,.12,.10)*ripple;gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}'});
  const sea=solid(root,new THREE.PlaneGeometry(75,65),seaMaterial,0,waterY,-9);sea.rotation.x=-Math.PI/2;
  function tree(p,x,z,s){
    box(p,wood,x,.25*s,z,.09*s,.53*s,.09*s);
    cone(p,pine,x,.46*s,z,.32*s,.62*s,7);cone(p,leaf,x,.71*s,z,.24*s,.59*s,7);
  }
  // Keep each half of the horizon separately culled when looking away.
  const coast=group(root),distantCoasts=[group(root),group(root)];
  function island(x,z,size,detail,parent=coast){
    const g=group(parent,x,-.04,z),sx=size*(.9+rand()*.2);
    const base=drum(g,stone,0,0,0,sx*.92,sx,.37,8);base.scale.z=.71;
    const fringe=drum(g,sand,0,.16,0,sx*.91,sx*.99,.14,8);fringe.scale.z=.72;
    const top=drum(g,grass,0,.245,0,sx*.83,sx*.92,.10,8);top.scale.z=.7;
    const land=group(g,0,.29,0);
    for(let i=0;i<8;i++){
      const a=rand()*Math.PI*2;const rock=solid(g,new THREE.DodecahedronGeometry(size*(.05+rand()*.11)),i%2?stone:stone2,Math.cos(a)*sx,0,Math.sin(a)*sx*.72);rock.scale.y=1.4;
    }
    if(detail)detail(land);
  }
  function cottage(p,x,z,s,roof){
    box(p,cream,x,.21*s,z,.58*s,.42*s,.42*s);
    const cap=cone(p,roof,x,.52*s,z,.48*s,.28*s,4);cap.rotation.y=Math.PI/4;cap.scale.z=.86;
    box(p,dark,x,.15*s,z+.215*s,.10*s,.27*s,.014*s);
    box(p,teal,x+.18*s,.24*s,z+.215*s,.09*s,.1*s,.015*s);
  }
  // A route coordinate is the centre of the moored boat. Keep the coast,
  // rocks and pier outside its 45 cm turning radius.
  function portIsland(id,size,detail){
    const {x,z}=ports[id];
    island(x+Math.sign(x)*(.55+size*1.26),z-.12,size,detail);
  }
  portIsland('home',1.18,p=>{cottage(p,-.27,0,.85,red);cottage(p,.05,-.35,.65,slate);tree(p,-.53,.34,.58);});
  portIsland('bell',1.07,p=>{cottage(p,-.34,.15,.64,red);box(p,cream,.17,.45,-.1,.34,.9,.33);cone(p,red,.17,1.06,-.1,.32,.39,4);for(const dx of [-.10,.10])box(p,dark,.17+dx,.75,.075,.075,.17,.012);tree(p,-.25,-.31,.83);});
  portIsland('east',1.15,p=>{
    drum(p,cream,0,.42,0,.19,.30,.84);drum(p,red,0,.57,0,.204,.24,.20);
    drum(p,dark,0,.94,0,.245,.245,.075);drum(p,yellow,0,1.095,0,.154,.154,.24,8);
    cone(p,red,0,1.30,0,.25,.20,8);cottage(p,.47,.08,.58,slate);tree(p,.42,-.27,.65);
  });
  portIsland('inlet',.90,p=>{cottage(p,.13,-.12,.74,slate);tree(p,.36,.21,.70);});
  for(let i=0;i<8;i++){
    const x=-15+4.3*i,z=-10-rand()*2.3, r=1.4+rand()*1.8;
    island(x,z,r,p=>{for(let j=0;j<7;j++)tree(p,(rand()-.5)*r,(rand()-.5)*r*.62,1+rand());},distantCoasts[i<4?0:1]);
  }
  const shoal=group(root,.14,waterY,-1.64);
  for(let i=0;i<15;i++){const r=solid(shoal,new THREE.DodecahedronGeometry(.08+rand()*.10),stone2,(rand()-.5)*1.45,rand()*.08,(i%2?1:-1)*(.47+rand()*.18));r.scale.y=.85;}
  batchStaticMeshes(shoal);
  function tag(id,text,x,y,z,w,h,background,fn){
    const plate=api.makeLabel(text,{width:w,height:h,fontSize:62,color:'#fffaf0',background});
    plate.position.set(x,y,z);plate.name='post.'+id;plate.rotation.x=-.15;root.add(plate);
    if(fn)api.interactive(plate,()=>{fn();refresh();},text);
    return plate;
  }
  const mailTags={};
  for(const [id,p] of Object.entries(ports)){
    if(id==='buoy'){
      const buoy=group(coast,p.x,waterY,p.z+.67);
      drum(buoy,cream,0,.06,0,.085,.13,.23);cone(buoy,red,0,.25,0,.08,.16,8);
    }else{
      const dock=group(coast,p.x+Math.sign(p.x)*.88,waterY,p.z);
      box(dock,wood,0,.128,0,.76,.05,.31);
      for(let i=-3;i<=3;i++)box(dock,sand,i*.106,.163,0,.095,.02,.33);
      for(const side of [-1,1])for(const end of [-1,1])drum(dock,wood,side*.30,.08,end*.17,.04,.04,.32,7);
    }
    const mail=mailStops.includes(id);
    const label=tag(id,p.name,p.x,id==='buoy'?1.12:.81,p.z+.08,mail?1.58:1.06,mail ? .36 : .30,'#234652',()=>choose(id));
    if(mail)mailTags[id]=label;
  }
  batchStaticMeshes(coast);
  for(const shore of distantCoasts)batchStaticMeshes(shore);

  const waterways=new Map();
  for(const [a,b,,rule] of lanes){
    const color=rule?0xffac55:0xc8ece3;
    if(!waterways.has(color))waterways.set(color,{positions:[],distances:[]});
    const {positions,distances}=waterways.get(color);
    const s=ports[a],e=ports[b];
    positions.push(s.x,waterY+.012,s.z,e.x,waterY+.012,e.z);
    // Each waterway starts its dash pattern at zero even when drawn as one batch.
    distances.push(0,Math.hypot(e.x-s.x,e.z-s.z));
  }
  for(const [color,{positions,distances}] of waterways){
    const geometry=new THREE.BufferGeometry();
    geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
    geometry.setAttribute('lineDistance',new THREE.Float32BufferAttribute(distances,1));
    const material=new THREE.LineDashedMaterial({color,dashSize:.10,gapSize:.10});
    root.add(new THREE.LineSegments(geometry,material));
  }
  const boat=group(root);boat.scale.setScalar(1.18);
  const hull=drum(boat,red,0,0,0,.21,.125,.15,8);hull.scale.z=1.82;
  const rim=drum(boat,cream,0,.063,0,.214,.207,.018,8);rim.scale.z=1.82;
  box(boat,cream,0,.14,.01,.25,.19,.31);box(boat,slate,0,.256,.02,.28,.045,.32);
  box(boat,teal,0,.175,.171,.18,.079,.012);drum(boat,dark,0,.32,-.11,.045,.055,.13,8);
  for(const side of [-1,1])box(boat,teal,side*.126,.175,.01,.012,.079,.22);
  box(boat,wood,0,.245,.22,.025,.35,.025);box(boat,yellow,.065,.382,.22,.13,.08,.015);
  batchStaticMeshes(boat);
  // The wake stays flat at the waterline even as the hull rolls.
  const wake=group(root);
  for(const side of [-1,1]){
    const m=box(wake,cream,side*.21,0,-.49,.035,.008,.48);m.rotation.y=-side*.41;
    box(wake,cream,side*.08,0,-.47,.023,.008,.17);
  }
  batchStaticMeshes(wake);
  const flags={};
  for(const id of mailStops){
    const p=ports[id],flag=group(root,p.x+Math.sign(p.x)*.85,waterY+.17,p.z);
    drum(flag,wood,0,.28,0,.018,.018,.58);box(flag,yellow,-Math.sign(p.x)*.145,.48,0,.29,.16,.02);flags[id]=flag;
  }
  // Paint on the same textures for every move. The chart remains readable in
  // immersive VR where the desktop toolbar and HTML instructions are absent.
  function updateMail(id,delivered){
    const label=mailTags[id];
    if(label.userData.delivered===delivered)return;
    label.userData.delivered=delivered;
    label.userData.stampTime=delivered?elapsed:null;
    label.scale.setScalar(1);
    flags[id].visible=!delivered;
    const tex=label.material.map,canvas=tex.image,ctx=canvas.getContext('2d');
    ctx.fillStyle=delivered?'#075040':'#793b13';ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle=delivered?'#87f3c5':'#ffe19a';
    ctx.beginPath();
    if(delivered)ctx.arc(112,96,66,0,2*Math.PI);
    else ctx.rect(33,42,158,108);
    ctx.fill();
    ctx.beginPath();ctx.lineWidth=delivered?17:10;ctx.strokeStyle=delivered?'#075040':'#793b13';
    if(delivered){ctx.moveTo(72,94);ctx.lineTo(104,126);ctx.lineTo(155,65);}
    else{ctx.moveTo(30,46);ctx.lineTo(112,107);ctx.lineTo(194,46);}
    ctx.stroke();
    ctx.fillStyle='#fffdf6';ctx.font='bold 114px "Malgun Gothic",sans-serif';
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(ports[id].name,canvas.width/2+93,97,canvas.width-245);
    tex.needsUpdate=true;
  }
  const board=tag('schedule','',0,2.14,-3.45,7.52,1.09,'#102f3c',null);
  function drawBoard(headline,goal,detail,done){
    const tex=board.material.map,canvas=tex.image,ctx=canvas.getContext('2d'),w=canvas.width;
    ctx.fillStyle=done?'#073e35':'#102e3a';ctx.fillRect(0,0,w,192);
    ctx.fillStyle=done?'#146552':'#1b4654';ctx.fillRect(0,0,w,59);
    ctx.textAlign='center';ctx.textBaseline='middle';
    function line(text,y,size,color){
      ctx.font='bold '+size+'px "Malgun Gothic",sans-serif';ctx.fillStyle=color;
      ctx.fillText(text,w/2,y,w-46);
    }
    line(headline,29,46,'#ffdc88');
    line(goal,95,52,'#fffaf0');
    line(detail,157,46,'#9af3e0');
    tex.needsUpdate=true;
  }
  let elapsed=0,minute=0,best=null,warning='',hudXR=false;
  function choose(id){
    const state=route.read();
    if(state.mode!=='plan')return;
    const count=state.plan.length;
    route.append(id);
    warning=state.plan.length===count?state.message:'';
  }
  function control(id,name,x,fn){
    tag(id,name,x,.32,3.11,.91,.30,id==='go'?'#874626':'#315963',()=>{
      warning='';
      fn();
    });
  }
  control('wait','1분 대기',-2,()=>choose('wait'));
  control('undo','한 칸 취소',-1,route.undo);
  control('go','출항',0,()=>{
    if(route.read().mode==='plan'&&!route.read().plan.length)warning='먼저 지도에서 갈 곳을 고르세요.';
    else route.launch();
  });
  control('stop','다음 정박',1,route.stop);
  control('again','새 항차',2,reset);
  function nextAction(s){
    if(warning)return warning;
    if(s.mode==='done')return s.time>expressMinutes
      ?'‘새 항차’에서 '+(s.time-expressMinutes)+'분을 줄여 급행에 도전하세요.'
      :'‘새 항차’로 다른 항로도 찾아보세요.';
    if(s.mode==='sail')return s.message;
    if(s.plan.length)return '‘출항’을 누르거나 다음 지점을 고르세요.';
    if(s.delivered.length===2)return s.at==='buoy'||s.at==='bell'?'‘본항’을 고른 뒤 ‘출항’을 누르세요.':'‘흰 부표’와 ‘본항’을 차례로 고르세요.';
    if(s.at==='home')return s.delivered.includes('bell')?'‘흰 부표’와 ‘동쪽 등대’를 차례로 고르세요.':'‘종탑섬’을 고른 뒤 ‘출항’을 누르세요.';
    if(s.at==='inlet')return s.delivered.includes('east')?'‘흰 부표’와 ‘종탑섬’을 차례로 고르세요.':'‘동쪽 등대’를 고른 뒤 ‘출항’을 누르세요.';
    if(s.at!=='buoy'&&tide(s.time)==='low')return '간조입니다. ‘흰 부표’를 거쳐 가세요.';
    return s.delivered.includes('bell')?'‘동쪽 등대’를 고른 뒤 ‘출항’을 누르세요.':'‘종탑섬’을 고른 뒤 ‘출항’을 누르세요.';
  }
  const currentMinute=s=>s.time+Math.floor((s.leg?.elapsed??0)+1e-8);
  function refresh(){
    const s=route.read(),done=s.mode==='done',count=s.delivered.length;
    minute=currentMinute(s);
    hudXR=api.isXR();
    if(done)best=Math.min(best??Infinity,s.time);
    const result=s.time<=expressMinutes?'급행 배달 성공':'배달 완료';
    const challenge=done?result:'급행 도전 · '+expressMinutes+'분 안에 귀항';
    const status=minute+'분  ·  배달 '+count+'/2';
    const header=challenge+'     |     '+status+(best===null?'':'     |     최고 '+best+'분');
    let goal='종탑섬과 동쪽 등대에 편지를 배달하고 본항으로 돌아오세요.';
    if(done)goal='편지 두 통 배달 완료 · 본항 귀환';
    else if(count===2)goal='두 통 모두 배달했습니다. 본항으로 돌아오세요.';
    else if(count===1)goal=ports[s.delivered[0]].name+' 배달 완료  ·  남은 배달지  '+(s.delivered[0]==='bell'?'동쪽 등대':'종탑섬');
    const hint=nextAction(s);
    const names=s.plan.map(id=>id==='wait'?'대기':ports[id].name);
    const limit=s.leg?4:6;
    const itinerary=(names.length>limit?'… → ':'')+names.slice(-limit).join(' → ');
    const detail=itinerary&&!warning?(s.leg?s.message+'   |   ':'예정   ')+itinerary:hint;
    drawBoard(header,goal,detail,done);
    // Keep the full plan next to feedback on the desktop. In VR the board
    // carries the route, leaving the headset card free for the next action.
    const phase=tide(minute)==='high'?'만조':'간조';
    if(hudXR)api.setHUD(status+'  ·  '+(done?result:phase),done?'본항 귀환  ·  '+hint:hint);
    else{
      const title='해협 우편선  ·  '+minute+'분  ·  '+phase+'  ·  배달 '+count+'/2';
      const plan=names.length?'예정  '+names.join(' → ')+'   |   ':'';
      api.setHUD(title,done?result+' · 본항 귀환  |  '+hint:plan+hint);
    }
    for(const id of mailStops)updateMail(id,s.delivered.includes(id));
    wake.visible=s.mode==='sail'&&!s.leg.wait;
    shoal.position.y=waterY-(tide(minute)==='high' ? .14 : .02);
  }
  function reset(){
    warning='';route.reset();
    if(!api.isXR()){api.teleport(0,6.65);camera.position.y=3.45;rig.updateMatrixWorld(true);camera.lookAt(0,.34,-.15);}
    refresh();
  }
  api.onFrame(dt=>{
    elapsed+=dt;seaMaterial.uniforms.clock.value=elapsed;
    const state=route.read();
    const sailing=state.mode==='sail';
    if(sailing)route.advance(dt);
    if(api.isXR()!==hudXR||(sailing&&(state.mode!=='sail'||currentMinute(state)!==minute)))refresh();
    const p=state.leg?route.position():ports[state.at];
    // The keel is .0885 m below the centre, so the hull intersects the sea
    // throughout the full bob and roll. Preserve the last heading at a stop.
    boat.position.set(p.x,waterY+.025+Math.sin(elapsed*3.1)*.008,p.z);
    if(wake.visible){
      boat.rotation.y=p.angle;
      wake.position.set(p.x,waterY+.009,p.z);wake.rotation.y=p.angle;
    }else if(!state.time)boat.rotation.y=0;
    boat.rotation.z=Math.sin(elapsed*2.1)*.024;
    for(const id of mailStops){
      const label=mailTags[id],stamp=label.userData.stampTime;
      if(stamp===null)continue;
      const t=Math.min(1,(elapsed-stamp)/.65);
      label.scale.setScalar(1+.18*Math.sin(Math.PI*t));
      if(t===1)label.userData.stampTime=null;
    }
  });
  reset();
  function loadRoute(input){
    const steps=decodePlan(input), review=reviewPlan(steps);
    if(!review.ok){api.announce(review.reason);return;}
    for(const to of steps)choose(to);
    refresh();
  }
  function journal(){
    const s=route.getState();
    return {format:'post-voyage-1',completed:s.mode==='done',lastPort:s.at,minute:s.time,delivered:s.delivered,arrivals:s.log};
  }
  return {reset,loadRoute,journal,getState:route.getState};
}
