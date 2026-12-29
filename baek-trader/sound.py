# ດົນຕີ + ສຽງປະກອບ ສ້າງດ້ວຍຄະນິດສາດລ້ວນ
import numpy as np, wave, os
R=44100; D=32; N=R*D; rng=np.random.default_rng(4)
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
# ພາກ 1: Am ໜັກໜ່ວງ
B=.5
chords=[(45,[57,64,69,72]),(41,[57,60,65,69]),(43,[55,59,62,67]),(45,[57,60,64,69])]
t=0;b=0
while t<16.2:
    root,c=chords[b//6%4]
    if b%6==0: add(mus,t,pad([root,root+7]+c[:2],3.6),.13); add(mus,t,pluck(root,3),.3)
    if t<14.6: add(mus,t,pluck([c[0],c[2],c[3],c[1]+12,c[3],c[2]][b%6]),.17*(1+.2*(b%3==0)))
    t+=B;b+=1
for t0,m in[(1,76),(2,74),(4,72),(5.5,74),(7,71),(10.6,76),(11.2,79),(11.8,81),(12.6,84),(13.6,81)]: add(mus,t0,pluck(m,3),.2)
# ຫົວໃຈເຕັ້ນ
for t0 in(14.95,15.75,16.5): add(fx,t0,thud(),.35);add(fx,t0+.2,thud(),.22)
# ພາກ 2: C ອົບອຸ່ນ
t=19.4;b=0;ch2=[(48,[60,64,67,72]),(43,[59,62,67,71]),(45,[60,64,69,72]),(41,[60,65,69,72])]
while t<30.6:
    root,c=ch2[b//6%4]; q=min(1,.45+(t-19.4)/9)
    if b%6==0: add(mus,t,pad([root,root+7]+c,3.9),.24*q);add(mus,t,pluck(root,3),.34*q)
    add(mus,t,pluck([c[0],c[2],c[3],c[1]+12,c[3],c[2]][b%6]),.2*q)
    if t>24.9: add(fx,t,noise(.08,4000,11000)*np.exp(-np.arange(int(.08*R))/R*60),.05);
    if t>26.9 and b%2==0: add(fx,t,thud(),.2)
    t+=B;b+=1
add(mus,30.4,pad([48,55,60,64,67,72],3,.05),.3)
for t0,m in[(20.4,76),(21.4,79),(22.4,74),(23.4,76),(24.4,72),(25.4,76),(25.9,79),(26.4,84),(27.4,83),(28.4,79),(29.4,81),(30.4,84)]: add(mus,t0,pluck(m,3),.24)
for t0 in(10.7,12.2,13.4,21.3,22.9,26.2,29): chirp(t0,.05)
# ກະທົບ
for t0,p in[(.8,.7),(4.6,.75),(6.4,.8),(8.2,.85),(14.6,1.35)]:
    add(fx,t0,thud(p),.75); w=noise(.5,250,1500)*np.linspace(0,1,int(.5*R))**2; add(fx,t0-.5,w,.12)
for i in range(6): add(fx,18.03+.09*i,thud(.6),.6)
add(fx,18.05,thud(1.6),.8); add(fx,18.05,noise(1.6,80,2500)*np.exp(-np.arange(int(1.6*R))/R*3.2),.3)
for i in range(6): add(fx,24.35+.17*i,noise(.3,500,3000)*np.sin(np.linspace(0,np.pi,int(.3*R)))**2,.07)
for t0 in np.arange(15.0,17.4,.4):
    n=int(.12*R);q=np.arange(n)/R;add(fx,t0,np.sin(2*np.pi*1150*q)*np.sin(np.pi*q/.12),.09)
w=noise(D,150,600);add(fx,0,w,.012)
def verb(x,s):
    r=np.random.default_rng(s);n=int(2.2*R);h=r.standard_normal(n)*np.exp(-np.arange(n)/R*3);h/=np.sqrt((h**2).sum());L=len(x)+n
    return np.fft.irfft(np.fft.rfft(x,L)*np.fft.rfft(h,L),L)[:len(x)]
o=np.stack([mus+fx+.32*verb(mus,s)+.12*verb(fx,s) for s in(1,2)],1)[:N]
o=np.tanh(o*1.15);o*=.9/np.abs(o).max();o[-int(.5*R):]*=np.linspace(1,0,int(.5*R))[:,None]
p=os.path.join(os.path.dirname(os.path.abspath(__file__)),'sound.wav')
with wave.open(p,'wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(R);f.writeframes((o*32767).astype('<i2').tobytes())
