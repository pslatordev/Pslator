// PSLATOR experimental x86-64 subset interpreter. Educational test core only.
export const REG_NAMES=["RAX","RCX","RDX","RBX","RSP","RBP","RSI","RDI"];
export class CpuFault extends Error{constructor(message,rip){super(message);this.name="CpuFault";this.rip=rip}}
export class X64Sandbox{
 constructor(memorySize=65536){this.mem=new Uint8Array(memorySize);this.regs=new BigUint64Array(16);this.rip=0;this.flags={zf:false,sf:false,cf:false,of:false};this.halted=false;this.steps=0}
 load(bytes,at=0){if(at+bytes.length>this.mem.length)throw new Error("Program exceeds sandbox memory");this.mem.set(bytes,at);this.rip=at;this.halted=false;this.steps=0}
 u8(){if(this.rip>=this.mem.length)throw new CpuFault("Instruction fetch outside memory",this.rip);return this.mem[this.rip++]}
 u32(){let n=0;for(let i=0;i<4;i++)n|=this.u8()<<(i*8);return n>>>0}
 u64(){let lo=BigInt(this.u32()),hi=BigInt(this.u32());return (hi<<32n)|lo}
 setReg(i,v){this.regs[i]=BigInt.asUintN(64,v)}
 step(){if(this.halted)return {halted:true};const start=this.rip;let op=this.u8(),rex=0;
  if(op>=0x40&&op<=0x4f){rex=op;op=this.u8()}
  if(op===0x90){/* NOP */}
  else if(op>=0xb8&&op<=0xbf){const r=(op-0xb8)+((rex&1)?8:0);this.setReg(r,(rex&8)?this.u64():BigInt(this.u32()))}
  else if(op===0xc3){this.halted=true}
  else if(op===0xf4){this.halted=true}
  else if(op===0xcc){throw new CpuFault("INT3 breakpoint encountered",start)}
  else if(op===0xeb){const d=this.u8();this.rip=(this.rip+(d<128?d:d-256))>>>0}
  else if(op===0x05&&rex===0x48){const imm=BigInt(this.u32());this.setReg(0,this.regs[0]+BigInt.asIntN(32,imm));this.flags.zf=this.regs[0]===0n}
  else if(op===0x2d&&rex===0x48){const imm=BigInt(this.u32());this.setReg(0,this.regs[0]-BigInt.asIntN(32,imm));this.flags.zf=this.regs[0]===0n}
  else if(op===0x31){const modrm=this.u8();if(modrm===0xc0){this.setReg(0,0n);this.flags.zf=true}else throw new CpuFault("Unsupported XOR addressing mode",start)}
  else if(op===0x89||op===0x8b){const m=this.u8();if((m&0xc0)!==0xc0)throw new CpuFault("Memory ModRM forms are not implemented",start);let src=((m>>3)&7)+((rex&4)?8:0),dst=(m&7)+((rex&1)?8:0);if(op===0x89)this.setReg(dst,this.regs[src]);else this.setReg(src,this.regs[dst])}
  else throw new CpuFault("Unsupported opcode 0x"+op.toString(16).padStart(2,"0"),start);
  this.steps++;return {rip:this.rip,opcode:op,halted:this.halted}
 }
 run(maxSteps=10000){try{while(!this.halted&&this.steps<maxSteps)this.step();return {ok:true,halted:this.halted,steps:this.steps,registers:Object.fromEntries(REG_NAMES.map((n,i)=>[n,"0x"+this.regs[i].toString(16)])),rip:this.rip,reason:this.halted?"HLT/RET reached":`Step limit (${maxSteps}) reached`}}catch(e){return {ok:false,steps:this.steps,rip:this.rip,error:e.message,registers:Object.fromEntries(REG_NAMES.map((n,i)=>[n,"0x"+this.regs[i].toString(16)]))}}}
}
export function parseHexBytes(input){const clean=input.replace(/0x/gi,"").replace(/[^0-9a-f]/gi,"");if(clean.length%2)throw new Error("Hex input must contain complete bytes");return Uint8Array.from(clean.match(/.{2}/g)||[],x=>parseInt(x,16))}
