// Interface placeholders only. These deliberately return ENOSYS until implemented.
export const ERRNO={SUCCESS:0,ENOSYS:78,EINVAL:22};
export class OrbisKernelStub{
 constructor(){this.nextFd=3;this.handles=new Map()}
 open(path){return {errno:ERRNO.ENOSYS,fd:-1,message:"sceKernelOpen is not implemented: "+path}}
 read(fd,length){return {errno:ERRNO.ENOSYS,bytesRead:0,message:"sceKernelRead is not implemented"}}
 getSystemTime(){return {errno:ERRNO.SUCCESS,microseconds:Math.floor(performance.now()*1000)}}
}
export const HLE_STATUS={kernel:"stub",libScePad:"Gamepad API bridge only",libSceAudio:"not implemented",libSceNp:"not implemented",graphics:"not implemented"};
