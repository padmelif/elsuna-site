// Özgün taş görselleri: dışbükey kesim içinde kırılma, tam iç yansıma, renk ayrışması ve soğurma izlenir.
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
typedef struct{double x,y,z;}V;
static V v(double x,double y,double z){V a={x,y,z};return a;}
static V add(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);} static V mul(V a,double k){return v(a.x*k,a.y*k,a.z*k);}
static double dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;} static V nor(V a){return mul(a,1/sqrt(dot(a,a)));}
static V P[200];static double D[200];static int np=0;
static void pl(V n,double d,V s){V m=v(n.x/s.x,n.y/s.y,n.z/s.z);double l=sqrt(dot(m,m));P[np]=mul(m,1/l);D[np++]=d/l;}
static double ss(double a,double b,double x){x=(x-a)/(b-a);x=x<0?0:x>1?1:x;return x*x*(3-2*x);}
static double hs(int n){unsigned x=n*374761393u+668265263u;x=(x^(x>>13))*1274126177u;return ((x^(x>>16))&0xffffff)/16777216.0;}
static V L[70];static double LW[70],LI[70];
static double kutu(V d,V c,V u,double w,double h,double s){double k=dot(d,c);if(k<=0)return 0;V p=v(c.y*u.z-c.z*u.y,c.z*u.x-c.x*u.z,c.x*u.y-c.y*u.x);double a=fabs(dot(d,u)/k),b=fabs(dot(d,p)/k);return (1-ss(w-s,w+s,a))*(1-ss(h-s,h+s,b));}
static double env(V d){
  double r=.02+.26*ss(-.4,1,d.y)*ss(-.3,.6,d.z)+.05*ss(.2,1,d.z);
  r+=3.4*kutu(d,nor(v(-.55,.72,.55)),nor(v(.8,.6,0)),.42,.30,.03);
  r+=2.2*kutu(d,nor(v(.8,.25,.55)),nor(v(.3,-.95,0)),.75,.10,.02);
  r+=1.5*kutu(d,nor(v(-.85,-.3,.45)),nor(v(.3,-.9,0)),.6,.08,.02);
  r+=1.2*kutu(d,nor(v(.2,-.85,.5)),nor(v(1,.2,0)),.7,.09,.02);
  for(int i=0;i<60;i++){double c=dot(d,L[i]);if(c>LW[i])r+=LI[i]*ss(LW[i],LW[i]+(1-LW[i])*.5,c);}
  return r;}
static double cam(V d){ // yüzey yansıması: yumuşak, çapraz ışık bandı ve gökyüzü geçişi
  double u=d.x*.55-d.y*.83; // çapraz eksen
  double g=.10+.55*ss(-.9,.95,d.y);
  g+=2.6*ss(-.78,-.60,u)*(1-ss(-.40,-.30,u))+1.1*ss(-.24,-.17,u)*(1-ss(-.13,-.06,u))+.8*ss(.52,.60,u)*(1-ss(.70,.78,u));
  return g;}
static double fr(double c,double n1,double n2,double*ct){double s2=(n1/n2)*(n1/n2)*(1-c*c);if(s2>=1)return 1;*ct=sqrt(1-s2);double a=(n1*c-n2**ct)/(n1*c+n2**ct),b=(n2*c-n1**ct)/(n2*c+n1**ct);return .5*(a*a+b*b);}
static int giris(V o,V d,double*t,int*k){double a=-1e9,b=1e9;int ka=-1;for(int i=0;i<np;i++){double q=dot(P[i],d),w=D[i]-dot(P[i],o);if(fabs(q)<1e-12){if(w<0)return 0;}else{double x=w/q;if(q<0){if(x>a){a=x;ka=i;}}else if(x<b)b=x;}}if(a>b||ka<0)return 0;*t=a;*k=ka;return 1;}
static double boya_=1;static int siy=0;
static double izle(V o,V d,double t,int k,double ior,double em,int siyah){
  V n=P[k];double c=-dot(n,d),ct=0,F=fr(c,1,ior,&ct);V h=add(o,mul(d,t));
  V yr=nor(add(add(d,mul(n,2*c)),mul(h,siyah?.75:.35)));double g=cam(yr);if(siyah){g=.07*g+g*g*.42;return fmin(F,.22)*g*4.2+.004;}double r=siy?fmin(F,.30)*(.10*g+g*g*.55)*1.5:fmin(F,.35)*g*.6;
  V e=nor(add(mul(d,1/ior),mul(n,c/ior-ct)));double T=1-F;
  for(int b=0;b<14&&T>.004;b++){double m=1e9;int j=-1;for(int i=0;i<np;i++){double q=dot(P[i],e);if(q>1e-9){double x=(D[i]-dot(P[i],h))/q;if(x>1e-7&&x<m){m=x;j=i;}}}if(j<0)break;
    h=add(h,mul(e,m));T*=exp(-em*m);V g=P[j];double cc=dot(g,e);F=fr(cc,ior,1,&ct);
    if(F<1){V x=nor(add(mul(e,ior),mul(g,ct-ior*cc)));r+=T*(1-F)*boya_*env(nor(add(x,mul(h,.12))));}
    T*=F;e=nor(add(e,mul(g,-2*cc)));}
  return r;}
static V don(V a,double ax,double ay){double c=cos(ax),s=sin(ax);a=v(a.x,c*a.y-s*a.z,s*a.y+c*a.z);c=cos(ay);s=sin(ay);return v(c*a.x+s*a.z,a.y,-s*a.x+c*a.z);}
#define R M_PI/180
static V yon(double az,double eg){return v(sin(eg)*cos(az),sin(eg)*sin(az),cos(eg));} // eğim: tablodan
static void pirlanta(int n,V s,double kay){pl(v(0,0,1),.33,s);for(int i=0;i<n;i++){double a=2*M_PI*i/n+kay,h=M_PI/n;
  V q=yon(a,34*R);pl(q,q.x*cos(a)+q.y*sin(a),s); // taç ana
  V st=yon(a+h,21*R);pl(st,sin(21*R)*.63+cos(21*R)*.30,s);
  for(int z=-1;z<=1;z+=2){double b=a+z*h*.5;V g=yon(b,41*R);pl(g,sin(41*R)*.995+cos(41*R)*.012,s);V y=yon(b,(180-43.2)*R);pl(y,sin(43.2*R)*.995+cos(43.2*R)*.055,s);}
  V p=yon(a,(180-41.2)*R);pl(p,sin(41.2*R)*.985+cos(41.2*R)*.045,s);}
  int m=n*8;for(int i=0;i<m;i++){double a=2*M_PI*i/m;pl(v(cos(a),sin(a),0),1,s);}}
static void basamak(V s){double kr[8]={1,.86,1,.86,1,.86,1,.86};pl(v(0,0,1),.34,s);double eg[3]={52,38,24},yr[3]={1,.90,.78},yz[3]={0,.13,.25};
  for(int i=0;i<8;i++){double a=i*M_PI/4,w=(i%2)?1.13:1;pl(v(cos(a),sin(a),0),w,s);for(int j=0;j<3;j++){V q=yon(a,eg[j]*R);pl(q,sin(eg[j]*R)*yr[j]*w+cos(eg[j]*R)*yz[j],s);
    double e2[3]={56,46,38};V p=yon(a,(180-e2[j])*R);pl(p,sin(e2[j]*R)*yr[j]*w+cos(e2[j]*R)*(yz[j]+.06),s);}}(void)kr;}
static void kristal(void){V s=v(1,1,1);double ke[6]={0,.05,-.03,.02,.06,-.02},u[6]={0,.10,-.06,.16,.03,-.10};for(int i=0;i<6;i++){double a=i*M_PI/3+.26;V n=v(cos(a),0,sin(a));pl(n,.50+ke[i],s);
  V t=nor(v(cos(a)*.80,.60,sin(a)*.80));pl(t,.93+u[i]*.6,s);V b=nor(v(cos(a+.1)*.80,-.60,sin(a+.1)*.80));pl(b,.93-u[(i+2)%6]*.6,s);}}
static void hsv(double h,double s,double*c){for(int i=0;i<3;i++){double k=fmod(5-2*i+h*6+600,6),m=fmin(k,4-k);m=m<0?0:m>1?1:m;c[i]=1-s*m;}}
static void opal(V p,V n,double*c){ // renk oyunu: farklı derinlikte, yöne göre parlayan hücreler
  double top[3]={.80,.86,.94};for(int kat=0;kat<4;kat++){double f=3.1+kat*1.7;V q=add(mul(add(p,mul(n,-.10*kat)),f),v(kat*7.3,kat*3.1,kat*5.7));int ix=floor(q.x),iy=floor(q.y),iz=floor(q.z);double m1=9,m2=9;int id=0;
    for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++)for(int e=-1;e<=1;e++){int s=(ix+a)*73856093^(iy+b)*19349663^(iz+e)*83492791;V w=v(ix+a+hs(s),iy+b+hs(s+1),iz+e+hs(s+2));V z=add(w,mul(q,-1));double d=sqrt(dot(z,z));if(d<m1){m2=m1;m1=d;id=s;}else if(d<m2)m2=d;}
    V g=nor(v(hs(id+5)-.5,hs(id+6)-.5,hs(id+7)*.9+.1));double par=pow(fabs(dot(g,nor(add(n,v(-.25,.35,.5))))),5),kn=ss(.0,.22,m2-m1);double hue=.36+.42*hs(id+9)+.25*(1-dot(g,n));if(hs(id+11)<.28)hue=.94+.14*hs(id+12);double r[3];hsv(hue,.78,r);
    double w=par*kn*(kat<2?.92:.7);for(int i=0;i<3;i++)top[i]=top[i]*(1-w)+r[i]*w*1.18;}
  double gl=.42+.55*n.z;for(int i=0;i<3;i++)c[i]=top[i]*gl;}
int main(int ac,char**av){const char*ad=av[1];int N=atoi(av[2]),A=5;for(int i=0;i<60;i++){L[i]=nor(v(hs(i*9+1)*2-1,hs(i*9+2)*2-.8,hs(i*9+3)*1.1-.05));LW[i]=1-(.0010+.007*hs(i*9+4));LI[i]=5+13*hs(i*9+5);}
  double bo[3]={1,1,1};double ax=-.20,ay=.17,ol=1.13,ior=1.77,dis=.016,em[3]={0,0,0},kz=1.25;int tip=0;
  if(!strcmp(ad,"amethyst")){pirlanta(8,v(.86,1.06,.86),M_PI/8);em[0]=.62;em[1]=1.55;em[2]=.16;kz=1.75;bo[0]=.80;bo[1]=.40;bo[2]=1.15;}
  if(!strcmp(ad,"citrine")){pirlanta(8,v(1,1,1),0);em[0]=.03;em[1]=.36;em[2]=1.75;kz=1.6;bo[0]=1.12;bo[1]=.60;bo[2]=.13;}
  if(!strcmp(ad,"sapphire")){pirlanta(8,v(1,1,1),M_PI/8);for(int i=0;i<4;i++){double a=i*M_PI/2;pl(v(cos(a),sin(a),0),.86,v(1,1,1));} // köşeleri yumuşak kare kesim
    em[0]=1.5;em[1]=.62;em[2]=.05;bo[0]=.24;bo[1]=.47;bo[2]=1.5;dis=.012;kz=1.75;ax=-.18;ay=.15;ol=1.08;}
  if(!strcmp(ad,"quartz")){pirlanta(6,v(1,1,1),0);for(int i=0;i<6;i++){double a=i*M_PI/3+M_PI/6;pl(v(cos(a),sin(a),0),.90,v(1,1,1));}em[0]=.02;em[1]=.42;em[2]=.24;bo[0]=1.18;bo[1]=.62;bo[2]=.80;dis=.012;kz=1.3;ax=-.17;ay=.12;}
  if(!strcmp(ad,"opal"))tip=2;
  if(!strcmp(ad,"diamond")){pirlanta(8,v(1,1,1),0);ior=2.35;dis=.035;bo[0]=.86;bo[1]=.95;bo[2]=1.08;kz=1.35;ax=-.15;ay=.12;}
  float*o=malloc(sizeof(float)*4*N*N);
  for(int y=0;y<N;y++)for(int x=0;x<N;x++){double t[4]={0};for(int s=0;s<A*A;s++){double px=((x+(s%A+.5)/A)/N*2-1)*ol,py=-((y+(s/A+.5)/A)/N*2-1)*ol;double c[3];
      if(tip==2){double X=px/.86,Y=py/1.06,q=X*X+Y*Y;if(q>=1)continue;double z=.62*sqrt(1-q);V n=nor(v(px/(.86*.86),py/(1.06*1.06),z/(.62*.62)));opal(v(px,py,z),n,c);double ct,F=fr(n.z,1,1.45,&ct);double e=F*env(v(2*n.z*n.x,2*n.z*n.y,2*n.z*n.z-1))*1.25;for(int i=0;i<3;i++)c[i]=c[i]*(1-F)+e;}
      else{V O=don(v(px,py,5),ax,ay),d=don(v(0,0,-1),ax,ay);if(!strcmp(ad,"quartz"))O=don(v(-py,px,5),ax,ay),d=don(v(0,0,-1),ax,ay);double tt;int k;if(!giris(O,d,&tt,&k))continue;for(int i=0;i<3;i++)boya_=bo[i],c[i]=izle(O,d,tt,k,ior+dis*(i-1),em[i],tip==1);if(tip==1){c[0]*=.92;c[2]*=1.12;}}
      for(int i=0;i<3;i++){double g=c[i]*(tip==2?1:kz);t[i]+=tip==2?fmin(g,1.6):g/(1+g*.28);}t[3]+=1;}
    float*p=o+4*(y*N+x);double n=t[3]>0?t[3]:1;for(int i=0;i<3;i++)p[i]=t[i]/n;p[3]=t[3]/(A*A);}
  fwrite(o,sizeof(float),4*(size_t)N*N,stdout);return 0;}
