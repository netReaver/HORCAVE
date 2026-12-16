import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
export class Player{
 constructor(camera,renderer){this.camera=camera;this.renderer=renderer;this.position=new THREE.Vector3(0,1.65,7);this.velocity=new THREE.Vector3();this.keys={};this.yaw=0;this.pitch=-.12;this.locked=false;this.walkSpeed=4;this.stamina=100;this.onGround=true;
  addEventListener('keydown',e=>{this.keys[e.code]=true;if(['Tab','Space'].includes(e.code))e.preventDefault()});addEventListener('keyup',e=>this.keys[e.code]=false);
  renderer.domElement.addEventListener('click',()=>{if(!document.querySelector('.overlay:not(.hidden)')&&!document.querySelector('.modal:not(.hidden)'))renderer.domElement.requestPointerLock?.()});
  addEventListener('pointerlockchange',()=>this.locked=document.pointerLockElement===renderer.domElement);
  addEventListener('mousemove',e=>{if(!this.locked)return;this.yaw-=e.movementX*.0022;this.pitch-=e.movementY*.0022;this.pitch=THREE.MathUtils.clamp(this.pitch,-1.25,1.15)});
 }
 update(dt,state,location,collides=()=>false){const f=Number(this.keys.KeyW)-Number(this.keys.KeyS),s=Number(this.keys.KeyD)-Number(this.keys.KeyA);const moving=!!(f||s),running=!!(this.keys.ShiftLeft||this.keys.ShiftRight)&&moving&&this.stamina>0;this.stamina=running?Math.max(0,this.stamina-27*dt):Math.min(100,this.stamina+18*dt);const speed=this.walkSpeed*(running?2:1);const dir=new THREE.Vector3(s,0,-f).applyAxisAngle(new THREE.Vector3(0,1,0),this.yaw);if(moving)dir.normalize().multiplyScalar(speed*dt);const bound=location==='mine'?1248:location==='lab'?26:13;const nx=THREE.MathUtils.clamp(this.position.x+dir.x,-bound,bound),nz=THREE.MathUtils.clamp(this.position.z+dir.z,-bound,bound);if(!collides(nx,this.position.z))this.position.x=nx;if(!collides(this.position.x,nz))this.position.z=nz;
  if(this.keys.Space&&this.onGround){this.velocity.y=5;this.onGround=false}this.velocity.y-=14*dt;this.position.y+=this.velocity.y*dt;if(this.position.y<1.65){this.position.y=1.65;this.velocity.y=0;this.onGround=true}this.camera.position.copy(this.position);this.camera.rotation.order='YXZ';this.camera.rotation.y=this.yaw;this.camera.rotation.x=this.pitch;state.data.stamina=this.stamina;
 }
}
