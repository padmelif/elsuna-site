import subprocess,sys,numpy as np,cv2
N=int(sys.argv[1]) if len(sys.argv)>1 else 560
PAR={'diamond':[(.36,.27,.17),(.70,.60,.08)],'opal':[(.36,.27,.10)],'sapphire':[(.33,.27,.15),(.70,.64,.07)],'amethyst':[(.34,.25,.13),(.68,.62,.06)],'quartz':[(.55,.16,.12),(.40,.62,.06)],'citrine':[(.33,.27,.13),(.70,.66,.06)]}
for a in (sys.argv[2:] or PAR):
    p=np.frombuffer(subprocess.run(['./tas',a,str(N)],stdout=subprocess.PIPE).stdout,np.float32).reshape(N,N,4).copy()
    c,al=np.clip(p[...,:3],0,None),p[...,3:]; c=np.clip(c,0,3)
    hot=np.clip(c-.95,0,1)*al; k=N//4; sm=cv2.resize(hot,(k,k),interpolation=cv2.INTER_AREA); bl=cv2.resize(cv2.GaussianBlur(sm,(0,0),k*.018),(N,N)); c=c+bl*.6
    srgb=lambda x:np.where(x<=.0031308,12.92*x,1.055*np.clip(x,1e-6,None)**(1/2.4)-.055)
    c=srgb(np.clip(c,0,1)); al=al[...,0]
    if a=='quartz': c=1-(1-c*np.array([1.,.93,.97]))*(1-np.array([.62,.22,.36]))  # pembe kuvars: gölgeler bordo değil gül pembesi
    d=cv2.distanceTransform((al>.5).astype(np.uint8),cv2.DIST_L2,5)/N; kn=np.clip(1-d/.011,0,1)[...,None]*{'quartz':.75,'opal':.35}.get(a,.5)   # açık zeminde kenar kaybolmasın
    c=c*(1-kn)+c*np.array([.80,.42,.55] if a=='quartz' else [.35,.45,.68])*kn
    yy,xx=np.mgrid[0:N,0:N]/N   # ışık yıldızı
    for x,y,r in PAR[a]:
        dx,dy=np.abs(xx-x),np.abs(yy-y); s=np.clip(np.exp(-dx/(r*.22))*np.exp(-dy/(r*.018))+np.exp(-dy/(r*.22))*np.exp(-dx/(r*.018))+.9*np.exp(-(dx**2+dy**2)/(r*.10)**2),0,1)*np.clip(1-np.hypot(dx,dy)/r,0,1)**.5
        na=al+(1-al)*s; c=(c*al[...,None]*(1-s[...,None])+s[...,None])/np.maximum(na,1e-6)[...,None]; al=na
    im=np.dstack([np.clip(c,0,1),al])[...,[2,1,0,3]]; cv2.imwrite(f'{a}.png',(im*255+.5).astype(np.uint8))
