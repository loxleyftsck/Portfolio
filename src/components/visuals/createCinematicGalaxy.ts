import * as THREE from 'three';

// Art direction in the composition plane. Curves diverge in the outer disc
// instead of repeating a single logarithmic arm at regular intervals.
const arms = [
  [[0,0],[-24,5],[-29,15],[-16,28],[10,34],[48,30],[93,12],[135,-21],[165,-59],[178,-105],[168,-145],[125,-178],[40,-188],[-38,-167]],
  [[0,0],[21,-9],[25,-21],[8,-31],[-27,-29],[-65,-12],[-98,14],[-121,52],[-118,88],[-96,119],[-44,148],[27,169],[100,181],[186,170]],
  [[8,-19],[-18,-4],[-42,17],[-50,37],[-35,57],[8,75],[66,83],[132,74],[202,53],[269,25],[324,-10],[381,-61],[411,-138]],
  [[-14,19],[24,-2],[57,-26],[61,-51],[35,-76],[-5,-90],[-56,-87],[-106,-69],[-162,-38],[-222,9],[-264,58],[-303,131]],
  [[97,22],[172,-2],[260,-46],[312,-81],[348,-131],[355,-186],[340,-235],[276,-281]],
  [[-235,-100],[-150,-158],[-66,-212],[3,-248],[92,-276],[187,-271],[278,-239]],
];
const weights = [1., .97, .89, .98, .46, .28];

// The camera sees an 888-unit-wide field at the reference breakpoint.
// Deproject onto an inclined plane so camera motion preserves depth.
function project(x: number, y: number, height = 0) {
  const depth = (x*.385 + y*.923)*.93 / 142 + height;
  const k = 1 / (142*(1+depth/9.6));
  return new THREE.Vector3(x*k, -y*k, depth*142*k);
}

const vertex = `
  varying vec2 coord;
  varying float strength;
  attribute float weight;
  void main() {
    coord = uv;
    strength = weight;
    gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`;

const lighting = `
  uniform sampler2D noiseMap;
  uniform bool daylight;
  uniform float clock;
  varying vec2 coord;
  float n(vec2 p) {return texture2D(noiseMap,p/256.).r-.5;}
  float clouds(vec2 p) {
    mat2 m = mat2(1.64,1.36,-1.36,1.64);
    float c = n(p);
    c += .6*n(m*p);
    c += .41*n(m*m*p);
    return c+.3*n(m*m*m*p);
  }
  float gauss(float v) {return exp(-v*v);}
  vec4 emitLight(vec3 c) {
    float alpha = max(c.r,max(c.g,c.b));
    return vec4(c/max(alpha,.0001),alpha);
  }
`;

const gasFragment = lighting + `
  varying float strength;
  void main(){
    float s = coord.x;
    float w = coord.y;
    vec2 uv = vec2(s+.8*clock,w*26.);
    float broad = clouds(uv*vec2(.035,.07));
    float medium = clouds(uv*vec2(.082,.21)+broad*.54);
    float grit = n(uv*vec2(.65,.92)) + .5*n(uv*.38);
    float drift = .14*broad+.082*medium+.034*grit;
    float v = w+drift;
    float ridge = gauss(v*8.5);
    float veil = gauss(v*1.94);
    float lane = gauss((v+.27+.085*sin(s*.037))*10.) * smoothstep(-.63,.59,broad+.32*medium);
    float edge = gauss((v+.36+.05*sin(s*.037))*8.);
    float flicks = gauss((v-.17+.045*sin(.125*s))*24.);
    float filaments = ridge+.22*edge+.22*flicks;
    float hot = smoothstep(.08,.82,medium+.32*broad+.44*grit);
    float fog = veil * max(0., .195+.16*broad+.1*medium+.056*grit);
    float dust = (.86*filaments + .21*veil)*max(.02,.23+.36*broad+.4*medium+.31*grit+1.05*hot);
    float extinction = 1.-.87*lane;
    float gain = strength*extinction*(1.-smoothstep(.70,1.,abs(w)));
    if(daylight) {
      // Dense dust lanes silhouette the more luminous blue-white star clouds.
      float knots = smoothstep(.23,.96,medium+.24*broad+.5*grit);
      float glint = smoothstep(.43,.93,knots)*smoothstep(-.18,.24,v+.14);
      vec3 ink = mix(vec3(.045,.085,.19),vec3(.21,.43,.69),hot);
      ink = mix(ink,vec3(.86,.945,1.),glint);
      float optical = (2.1*fog+1.78*dust+.63*lane+.26*edge)*(1.-smoothstep(.7,1.,abs(w)));
      gl_FragColor = vec4(ink,1.-exp(-strength*optical));
    } else {
      vec3 gas = vec3(.8,.45,.40)*fog + mix(vec3(1.,.265,.086),vec3(1.,.48,.234),hot)*dust;
      gl_FragColor = emitLight(1.-exp(-gas*gain*1.87));
    }
  }
`;

const bulgeFragment = lighting + `
  void main(){
    vec2 p = coord;
    float r = length(p);
    float phi = atan(p.y,p.x+.0001)-3.52*log(1.+r*12.)-clock*.035;
    vec2 q = vec2(cos(phi), sin(phi))*r;
    float t = clouds(q*21.)+.67*clouds(75.*p)+.58*n(p*153.);
    float streak = .5+.5*cos(2.*phi+.45*t);
    float lanes = .5+.5*sin(9.*phi+.85*t);
    float density = max(.08,.5+.52*streak+.32*lanes+.41*t);
    float glow = gauss(r*2.75);
    float nucleus = gauss(r*7.3);
    float halo = gauss(r*1.46)*(1.-smoothstep(.64,.98,r));
    if(daylight){
      float radius = r*.34;
      float mist = clouds(q*4.3)+.58*clouds(q*12.)+.35*clouds(p*26.);
      float body = gauss(radius*1.95)*(1.-smoothstep(.61,.99,radius));
      float haze = body*clamp(.86+.23*mist+.11*t+.13*streak,0.,1.);
      vec3 sky = mix(vec3(.33,.48,.7),vec3(.028,.055,.15),clamp(body-.24*mist-.12*t,0.,1.));
      float bloom = gauss(r*2.18);
      vec3 light = mix(vec3(.63,.77,1.),vec3(1.,.60,.3),smoothstep(.16,.87,bloom));
      light = mix(light,vec3(1.,.994,.955),gauss(r*6.9));
      float energy = clamp((.48+.42*density+.24*mist+.19*t)*bloom+nucleus,0.,1.);
      gl_FragColor = vec4(mix(sky,light,energy),max(haze,energy));
    } else {
      vec3 base = vec3(.3,.159,.108)*halo + vec3(1.78,.89,.467)*glow;
      vec3 color = base*density + vec3(2.55,1.94,1.33)*nucleus;
      float flecks = smoothstep(.12,.44,n(p*112.)+.28*n(q*72.));
      vec3 light = 1.-exp(-color);
      light += vec3(.204,.113,.071)*flecks*glow;
      gl_FragColor = emitLight(min(light,vec3(1.)));
    }
  }
`;

const starVertex = `
  attribute vec3 velocity;
  attribute vec3 photometry;
  uniform float clock, scale;
  varying float brightness, distanceOut, sparkle;
  void main() {
    float seed = photometry.z;
    vec3 p = position + velocity*sin(seed+clock*(.24+.06*seed));
    vec4 eye = modelViewMatrix * vec4(p,1.);
    gl_Position = projectionMatrix * eye;
    distanceOut = length(p.xy);
    sparkle = 0.;
    brightness = photometry.x*(.84+.16*sin(seed*39.+clock*(.52+seed*.16)));
    gl_PointSize = max(1.2, photometry.y*scale*9.6/-eye.z);
  }
`;

export const starFragment = `
  uniform bool daylight;
  varying float distanceOut, brightness, sparkle;
  void main(){
    vec2 d = abs(gl_PointCoord*2.-1.);
    float r = length(d);
    float halo = exp(-5.*r*r);
    float rays = exp(-min(d.x,d.y)*40.)*max(0.,1.-r);
    float core = exp(-mix(10.,118.,sparkle)*r*r);
    float alpha = brightness*(core+.16*halo+sparkle*(.89*rays+.18*halo));
    vec3 tint = mix(vec3(1.,.76,.53),vec3(1.,.307,.085),smoothstep(.17,1.15,distanceOut));
    tint = mix(tint,vec3(1.,.73,.45),clamp(sparkle+core*.27,0.,1.));
    if(daylight){
      float star = smoothstep(.44,.92,brightness);
      tint = mix(vec3(.048,.127,.285),vec3(.94,.98,1.),star);
      tint = mix(tint,vec3(1.,.54,.17),sparkle);
      alpha *= mix(.56,1.12,max(star,sparkle));
    }
    gl_FragColor = vec4(tint,alpha);
  }
`;

export function createGalaxy() {
  const root = new THREE.Group();
  const disc = new THREE.Group();
  root.add(disc);
  let seed = 2181;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const jitter = () => random()+random()+random()-1.5;
  const map = new THREE.DataTexture(Uint8Array.from({ length: 256 * 256 }, () => random() * 256),
    256, 256, THREE.RedFormat);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.magFilter = THREE.LinearFilter;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.needsUpdate = true;

  const daylight = { value: false };
  const clock = { value: 0 };
  const scale = { value: 1 };
  const material = { transparent: true, depthWrite: false, toneMapped: false };
  const uniforms = { daylight, clock, scale, noiseMap: { value: map } };
  const strips: number[] = [], uv: number[] = [], power: number[] = [], faces: number[] = [];
  const curves = arms.map(points => new THREE.CatmullRomCurve3(points.map(([x,y])=>new THREE.Vector3(x,y,0))));
  const widthAt = (u: number) => 7 + 54*Math.sqrt(u);
  const gainAt = (u: number, i: number) => weights[i] *
    THREE.MathUtils.smoothstep(u, .032, .236) * (1-THREE.MathUtils.smoothstep(u,.675,1));
  curves.forEach((curve,i) => {
    const length = curve.getLength();
    const steps = Math.ceil(length/3);
    for (let k=0;k<=steps;k++) {
      const u = k/steps;
      const p = curve.getPointAt(u);
      // Blend neighboring tangents to keep the inner edge smooth in sharp bends.
      const tangent = curve.getPointAt(Math.min(1,u+.036))
        .sub(curve.getPointAt(Math.max(0,u-.036))).normalize();
      for (const side of [-1,1]){
        const d = side * widthAt(u) * (.53+.47*THREE.MathUtils.smoothstep(u,.1,.39));
        const vertex = project(p.x-d*tangent.y,p.y+d*tangent.x);
        strips.push(...vertex.toArray());
        uv.push(u*length+i*573,side);
        power.push(gainAt(u,i));
      }
      const j = power.length-2;
      if(k) faces.push(j-2,j-1,j,j,j-1,j+1);
    }
  });
  const ribbon = new THREE.BufferGeometry();
  ribbon.setAttribute('position',new THREE.Float32BufferAttribute(strips,3));
  ribbon.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  ribbon.setAttribute('weight',new THREE.Float32BufferAttribute(power,1));
  ribbon.setIndex(faces);
  const gas = new THREE.Mesh(ribbon,new THREE.ShaderMaterial({
    ...material, side: THREE.DoubleSide, forceSinglePass: true, uniforms,
    vertexShader: vertex, fragmentShader: gasFragment,
  }));
  const center = new THREE.Mesh(new THREE.PlaneGeometry(2.1,2.1),new THREE.ShaderMaterial({
    ...material, uniforms, vertexShader: `
      varying vec2 coord;
      uniform bool daylight;
      void main(){
        float extent = daylight ? 2.94 : 1.;
        coord = (uv-.5)*2.*extent;
        gl_Position = projectionMatrix*modelViewMatrix*vec4(position*extent,1.);
      }`,fragmentShader:bulgeFragment,
  }));
  center.rotation.order='ZXY';
  center.rotation.set(.90,0,.405);
  gas.renderOrder = 1;
  center.renderOrder = 2;
  disc.add(gas,center);

  // Groups of young stars follow the tangent of each individual filament.
  const count = 24000;
  const positions = new Float32Array(count*3);
  const photometry = new Float32Array(count*3);
  const velocity = new Float32Array(count*3);
  // Small star-forming regions, from the inner lane out to the tips.
  const nurseries = [[-221,13],[-192,-4],[-104,-68],[-79,-77],[-30,-91],[45,-59],
    [158,-39],[123,-11],[92,12],[131,74],[226,41],[309,-81],[210,-13],
    [-108,97],[-50,145],[46,169],[-47,53],[-56,9],[-23,-18],[45,23]];
  const clusters = Array.from({ length: 94 }, () => ({ arm: Math.floor(random()*4), u: .13+random()*.68 }));
  for (let i=0;i<count;i++) {
    if(i%15===0 || i%8===0) {
      const group = nurseries[Math.floor(i/15) % nurseries.length];
      const knot = i%15===0;
      const x = knot ? group[0]+jitter()*15 : jitter()*315;
      const y = knot ? group[1]+jitter()*10 : jitter()*211-x*.32;
      project(x,y,jitter()*.14).toArray(positions,i*3);
      const energy = random()**8;
      photometry[i*3] = (knot ? .09 : .46) + .97*energy;
      photometry[i*3+1] = (knot ? 2.1 : 2.6) + 3.8*energy;
      photometry[i*3+2] = random()*Math.PI*2;
      velocity[i*3] = jitter()*.023;
      velocity[i*3+1] = jitter()*.023;
      continue;
    }
    const cluster = i%3===0 ? clusters[Math.floor(random()*clusters.length)] : null;
    const a = cluster ? cluster.arm : Math.floor(random()*(i%7===0 ? 6 : 4));
    const u = cluster ? cluster.u + jitter()*.021 : random();
    const point = curves[a].getPointAt(u);
    const tangent = curves[a].getTangentAt(u);
    const loose = i%5===0;
    const width = widthAt(u);
    const offset = jitter()*width*(loose ? 2.12 : cluster ? .12 : .315);
    const p = project(point.x-tangent.y*offset, point.y+tangent.x*offset, jitter()*(loose ? .27 : .06));
    p.toArray(positions,i*3);
    const speed = (cluster ? .013 : .032)*random();
    velocity[i*3] = speed*tangent.x;
    velocity[i*3+1] = -speed*tangent.y;
    const bright = random()**9;
    photometry[i*3] = gainAt(u,a) * (.185+1.25*bright) * (cluster ? 1.27 : .95);
    photometry[i*3+1] = 1.15+random()*1.66+bright*2.9;
    photometry[i*3+2] = random()*Math.PI*2;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));
  geometry.setAttribute('velocity',new THREE.BufferAttribute(velocity,3));
  geometry.setAttribute('photometry',new THREE.BufferAttribute(photometry,3));
  const stars = new THREE.Points(geometry,new THREE.ShaderMaterial({
    ...material, uniforms, vertexShader: starVertex, fragmentShader: starFragment,
  }));
  stars.renderOrder=3;
  disc.add(stars);
  const layers = [gas,center,stars];
  const normal = new THREE.Vector3(-.265,.63,.73).normalize();
  return {
    root,
    resize(width:number, pixelRatio:number) {
      geometry.setDrawRange(0,THREE.MathUtils.clamp(Math.round(width*28),8300,count));
      scale.value = pixelRatio*THREE.MathUtils.clamp(width/888,.60,1.16);
    },
    setTheme(dark:boolean) {
      daylight.value = !dark;
      center.renderOrder = dark ? 2 : 0;
      layers.forEach(layer=>{layer.material.blending=dark ? THREE.AdditiveBlending : THREE.NormalBlending;});
    },
    draw(delta:number, pointer:THREE.Vector2) {
      clock.value += delta;
      const t=clock.value;
      root.rotation.set(-pointer.y*.065, pointer.x*.09, .017*Math.sin(.16*t));
      disc.quaternion.setFromAxisAngle(normal,.16*Math.sin((t-4)*.14));
    },
    dispose() {
      layers.forEach(layer=>{layer.geometry.dispose();layer.material.dispose();});
      map.dispose();
    },
  };
}
