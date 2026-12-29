# ດົນຕີ + ສຽງປະກອບ ສ້າງດ້ວຍຄະນິດສາດລ້ວນ
import numpy as np, wave, os, json
R=44100; D=90; N=R*D; rng=np.random.default_rng(4)
mus=np.zeros(N+R*6); fx=np.zeros(N+R*6)
hz=lambda m:440*2**((m-69)/12)
def add(b,t,x,g=1):
    i=int(t*R); x=x[:len(b)-i]; b[i:i+len(x)]+=x*g
def pluck(m,d=2.4):
    f=hz(m);n=int(d*R);t=np.arange(n)/R
    return sum(np.sin(2*np.pi*f*k*t*(1+.0003*k*k))*np.exp(-t*(1.6+k*1.3))/k**1.5 for k in range(1,8))*np.minimum(1,t/.004)
def pad(ms,d,a=1.2):
    n=int(d*R);t=np.arange(n)/R;env=np.minimum(1,t/a)*np.minimum(1,(d-t)/1.5);x=0
    for m in ms:
        for c in(-.4,.4):
            f=hz(m)+c;x=x+sum(np.sin(2*np.pi*f*k*t+k)/k**2 for k in range(1,5))
    return x*env/len(ms)
def noise(d,lo,hi):
    n=int(d*R);X=np.fft.rfft(rng.standard_normal(n));f=np.fft.rfftfreq(n,1/R);X[(f<lo)|(f>hi)]=0;x=np.fft.irfft(X,n);return x/np.abs(x).max()
def thud(p=1):
    n=int(.7*R);t=np.arange(n)/R;f=48+95*np.exp(-t*24);return (np.sin(2*np.pi*np.cumsum(f)/R)*np.exp(-t*7)+.45*noise(.7,150,1600)*np.exp(-t*30))*p
def chirp(t0,g=.1):
    for j in range(3):
        n=int(.1*R);t=np.arange(n)/R;f=2600+j*320+900*np.sin(np.pi*t/.1);add(mus,t0+j*.13,np.sin(2*np.pi*np.cumsum(f)/R)*np.sin(np.pi*t/.1)**2,g)
HERE=os.path.dirname(os.path.abspath(__file__))
A=[(45,[57,64,69,72]),(41,[57,60,65,69]),(43,[55,59,62,67]),(45,[57,60,64,69])]
C=[(48,[60,64,67,72]),(43,[59,62,67,71]),(45,[60,64,69,72]),(41,[60,65,69,72])]
def bed(t0,t1,ch,q0,q1,B=.6,every=1):
    t=t0;b=0
    while t<t1-.3:
        r,c=ch[b//8%4];q=q0+(q1-q0)*(t-t0)/(t1-t0)
        if b%8==0:
            add(mus,t,pad([r,r+7]+c[:3],min(5.6,t1-t+1.5)),.17*q);add(mus,t,pluck(r,3.4),.3*q)
        if b%every==0:add(mus,t,pluck([c[0],c[2],c[3],c[1]+12,c[3],c[2],c[1],c[2]][b%8],2.6),.15*q)
        t+=B;b+=1
bed(0,4.4,A,.9,.9,every=2);bed(4.8,34,A,.55,1.0);bed(34.4,48.4,A,.75,.75,.8,2);bed(48.6,53,A,.8,1.1,.45)
bed(58.4,68,C,.5,.75,.8,2);bed(68,88,C,.8,1.25,.6);add(mus,88,pad([48,55,60,64,67,72],2.6,.05),.3)
for t0 in(12.3,14.9,59.4,62.9,67.2,76.4,83.2,88.6):chirp(t0,.035)
for t0 in np.arange(35,41,.98):add(fx,t0,noise(.03,2500,6000)*np.exp(-np.linspace(0,6,int(.03*R))),.05)
for t0 in(32,38.6,40,52.0,52.8,53.4):add(fx,t0,thud(),.3);add(fx,t0+.2,thud(),.18)
for t0,p in[(18.9,.7),(20.9,.75),(24.2,.8),(28.6,.85),(32.7,.9),(50.7,1.35)]:
    add(fx,t0,thud(p),.62);w=noise(.5,250,1500)*np.linspace(0,1,int(.5*R))**2;add(fx,t0-.5,w,.1)
for t0 in(4.4,34.2,37.7,41,48.4):w=noise(.6,300,3000)*np.sin(np.linspace(0,np.pi,int(.6*R)))**2;add(fx,t0-.3,w,.12)
for t0 in np.arange(51.1,53.5,.4):
    q=np.arange(int(.12*R))/R;add(fx,t0,np.sin(2*np.pi*1150*q)*np.sin(np.pi*q/.12),.05)
for i in range(6):add(fx,54.1+.1*i,thud(.6),.55)
add(fx,54.15,thud(1.6),.8);add(fx,54.15,noise(1.6,80,2500)*np.exp(-np.arange(int(1.6*R))/R*3.2),.3)
for t0 in(74.2,75.8,77.3,78.3,79.4,80):add(mus,t0+1,pluck(84,1.6),.12);add(fx,t0,noise(.5,500,3000)*np.sin(np.linspace(0,np.pi,int(.5*R)))**2,.05)
def verb(x,s):
    r=np.random.default_rng(s);n=int(2.2*R);h=r.standard_normal(n)*np.exp(-np.arange(n)/R*3);h/=np.sqrt((h**2).sum());L=len(x)+n
    return np.fft.irfft(np.fft.rfft(x,L)*np.fft.rfft(h,L),L)[:len(x)]

# ສຽງພາກ: ຕັດເປັນວະລີ ວາງຕາມ timeline.js
VO=json.loads(open(HERE+'/timeline.js').read().split('=',1)[1].strip().rstrip(';'))
def load(n):
    with wave.open(f'{HERE}/vo/{n}.wav') as f:
        sr=f.getframerate();x=np.frombuffer(f.readframes(f.getnframes()),'<i2')/32768
    n2=round(len(x)*R/sr);X=np.fft.rfft(x);Y=np.zeros(n2//2+1,complex);k=min(len(X),len(Y));Y[:k]=X[:k];x=np.fft.irfft(Y,n2)*n2/len(x)
    a=np.abs(x);return x*.13/np.sqrt((x[a>.02]**2).mean())
clips={n:load(n) for n in{v[1] for v in VO}};vo=np.zeros(N+R*6);last=0
for v in VO:
    x=clips[v[1]][int(v[2]*R):int(v[3]*R)].copy();n=int(.012*R);x[:n]*=np.linspace(0,1,n);x[-n:]*=np.linspace(1,0,n)
    act=np.flatnonzero(np.abs(x)>.012);print(f"{v[0]:5.1f}-{v[0]+len(x)/R:5.1f} speech {v[0]+act[0]/R:5.2f}-{v[0]+act[-1]/R:5.2f} {'OVERLAP' if v[0]<last-.001 else ''}");last=v[0]+len(x)/R;add(vo,v[0],x)
c=np.cumsum(np.concatenate([[0],np.abs(vo)]));w=int(.4*R);e=np.zeros(len(vo));e[w//2:len(vo)-w//2]=(c[w:]-c[:-w])[:len(vo)-w+0][:len(e[w//2:len(vo)-w//2])]/w
duck=1-.62*np.clip(e/.03,0,1)
o=np.stack([(mus*.8+.28*verb(mus,s))*duck+(fx+.12*verb(fx,s))*(.45+.55*duck)+vo*2.0+.035*verb(vo,s) for s in(1,2)],1)[:N]
o=np.tanh(o*.95);o*=.9/np.abs(o).max();o[-int(.6*R):]*=np.linspace(1,0,int(.6*R))[:,None]
with wave.open(HERE+'/sound.wav','wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(R);f.writeframes((o*32767).astype('<i2').tobytes())
v=vo*2;v=np.tanh(v*.95)
with wave.open(HERE+'/vo_only.wav','wb') as f:f.setnchannels(1);f.setsampwidth(2);f.setframerate(R);f.writeframes((v[:N]*32767).astype('<i2').tobytes())
