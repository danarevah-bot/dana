import numpy as np
from scipy.signal import lfilter,butter,sosfilt
from scipy.io import wavfile
R=44100;D=31.2;N=int(R*D);B=.6;rs=np.random.RandomState(4)
L=np.zeros(N+R*4);Rr=L.copy();send=L.copy()
def put(x,t,g=1,pan=0,rv=.2):
    i=int(t*R)
    if i<0:x=x[-i:];i=0
    x=x[:len(L)-i];n=len(x);L[i:i+n]+=x*g*np.cos((pan+1)*np.pi/4)*1.2;Rr[i:i+n]+=x*g*np.sin((pan+1)*np.pi/4)*1.2;send[i:i+n]+=x*g*rv
f=lambda m:440*2**((m-69)/12)
def flt(x,a,k):return sosfilt(butter(2,a,k,fs=R,output='sos'),x)
C={}
def pluck(m,d=1.4,br=.5):
    if (m,d,br) in C:return C[m,d,br]
    n=int(d*R);p=R/f(m)-.5;P=int(p);fr=p-P;x=np.zeros(n);b=rs.uniform(-1,1,P);b=lfilter([br],[1,br-1],b);b-=b.mean();x[:P]=b
    g=.996;a=np.zeros(P+3);a[0]=1;a[P]-=g*.5*(1-fr);a[P+1]-=g*.5;a[P+2]-=g*.5*fr
    y=lfilter([1],a,x);y*=np.minimum(1,np.arange(n)[::-1]/(.1*R));y/=abs(y).max();C[m,d,br]=y;return y
def bell(m,d=1.8):
    t=np.arange(int(d*R))/R;w=2*np.pi*f(m)*t
    return (np.sin(w)*np.exp(-t*3)+.35*np.sin(w*2.76)*np.exp(-t*7)+.15*np.sin(w*5.4)*np.exp(-t*14))*np.minimum(1,t*400)
def bass(m,d=.55):
    t=np.arange(int(d*R))/R;w=2*np.pi*f(m)*t;return (np.sin(w)+.3*np.sin(2*w)+.1*np.sin(3*w))*np.exp(-t*3)*np.minimum(1,t*150)*np.minimum(1,(d-t)*40)
def kick():
    t=np.arange(int(.3*R))/R;return np.sin(2*np.pi*(48*t+5*(1-np.exp(-t*30))/2))*np.exp(-t*13)
def noise(d,k,a,b,kd='bandpass'):
    t=np.arange(int(d*R))/R;return flt(rs.randn(len(t)),[a,b],kd)*np.exp(-t*k)
def clap():
    x=noise(.22,22,900,4500);y=x.copy()
    for o in(.012,.024):i=int(o*R);y[i:]+=x[:-i]
    return y
def pad(ms,d):
    t=np.arange(int(d*R))/R;y=sum(np.sin(2*np.pi*f(m)*t*(1+e))+.3*np.sin(4*np.pi*f(m)*t) for m in ms for e in(-.0015,.0015));return y*np.minimum(1,t/.5)*np.minimum(1,(d-t)/.6)/len(ms)
ch={'C':([60,64,67,72],36),'G':([59,62,67,74],43),'Am':([60,64,69,72],45),'F':([60,65,69,72],41)}
seq=['C','F','C','G','Am','F','G','G','F','C','G','C','C']  # one per 2.4s bar
mel={2:[(0,76),(1,79),(1.5,81),(2,79),(3,76)],3:[(0,74),(1,79),(1.5,83),(2,79),(3,74)],4:[(0,76),(1,81),(1.5,84),(2,81),(3,76)],5:[(0,77),(1,81),(1.5,84),(2,81),(3,79)],6:[(0,79),(.5,81),(1,83),(2,86)],
 9:[(0,76),(1,79),(1.5,84),(2,88),(3,84)],10:[(0,83),(1,86),(1.5,83),(2,79),(3,81)],11:[(0,79),(1,84),(2,83),(2.5,84),(3,88)]}
for b,n in enumerate(seq):
    v,r=ch[n];t0=b*4*B;night=b==7 or(b==8)
    if b==12:
        for i,m in enumerate(v+[76,79,84]):put(pluck(m,2.4),t0+i*.045,.22,-.4+i*.13,.4)
        put(bass(r+12 if r<40 else r,1.8),t0,.45);put(bell(84,2.4),t0+.3,.16,.3,.6);put(bell(91,2.4),t0+.6,.1,-.3,.6);continue
    if b<2 or b==7: # gentle arpeggio
        if b<2:
            for i,q in enumerate([0,1,2,3,2,1,2,3]):put(pluck(v[q],1.8),t0+i*B/2,.3,-.3+.2*q,.4)
            put(bass(r+12,2.2),t0,.25);put(pad([m for m in v[:3]],2.6),t0,.07,0,.5)
        continue
    if b==8:continue
    pats=[(0,1,.3),(1,.8,.26),(1.5,-1,.17),(2.5,-1,.17),(3,.9,.26),(3.5,-1,.16)]
    for q,d,g in pats:
        for i,m in enumerate(v if d>0 else v[::-1]):put(pluck(m,.9,.6),t0+q*B+i*.013+rs.rand()*.004,g*.8,.35 if d>0 else -.35,.15)
    if b==6:pass
    for q in(0,1.5,2,3):put(bass(r+(7 if q==3 else 0)+(12 if r<40 else 0),.5),t0+q*B,.42)
    for q in(0,2,2.5):put(kick(),t0+q*B,.5,0,.03)
    for q in(1,3):put(clap(),t0+q*B,.13,.05,.25)
    for i in range(8):put(noise(.07,60,5500,12000),t0+i*B/2,.09 if i%2 else .05,.45,.05)
    for q,m in mel.get(b,[]):put(bell(m),t0+q*B,.17,.15,.5)
# night 18.0-19.8: music-box + clock ticks, hit at 19.8, dawn build to 21.6
for i,m in enumerate([72,76,79,76,81,79]):put(bell(m+0,1.6),18+i*.3,.15,-.4+.16*i,.8)
put(pad([57,60,64],2.0),17.9,.1,0,.6)
for i in range(3):put(noise(.04,120,1800,5000),18+i*.6,.22,0,.4)
up=flt(rs.randn(int(1.2*R)),[600,7000],'bandpass')*np.linspace(0,1,int(1.2*R))**3;put(up,18.6,.09,0,.4)
for i,m in enumerate([60,64,67,72,76,79,84]):put(pluck(m,2.4),19.8+i*.02,.26,-.5+i*.16,.5)
put(kick(),19.8,.7);put(bass(48,1.4),19.8,.45)
for i in range(16):put(bell([84,86,88,91,93,96][rs.randint(6)],1.1),19.85+i*.075+rs.rand()*.03,.09*(1-i/22),rs.uniform(-.8,.8),.8)
put(pad([53,57,60,65],2.0),19.8,.12,0,.6)
for i in range(6):put(clap(),20.7+i*.15,.03+.018*i,0,.3)
for i,m in enumerate([67,69,71,72,74,76]):put(pluck(m,1),20.7+i*.15,.24,0,.3)
# ambience: sea at open, morning birds
def sea(d):
    t=np.arange(int(d*R))/R;return flt(rs.randn(len(t)),[250,2600],'bandpass')*(.55+.45*np.sin(2*np.pi*t/3.2-.6))*np.minimum(1,t/.15)*np.minimum(1,(d-t)/1.2)
put(sea(5.8),0,.12,-.3,.1);put(sea(5.8),0,.12,.3,.1)
def chirp(a,b,d):
    t=np.arange(int(d*R))/R;return np.sin(2*np.pi*(a*t+(b-a)*t*t/2/d))*np.sin(np.pi*t/d)**2
for t in(21.3,22.0,23.1,24.2):
    p=rs.uniform(-.7,.7)
    for k in range(3):put(chirp(3200+k*250,4300+k*150,.09),t+k*.13,.045,p,.5)
# paper swish on cuts
for t in(4.8,7.2,9.6,12,14.4,18,25.2):
    n=int(.5*R);put(flt(rs.randn(n),[900,6000],'bandpass')*np.sin(np.pi*np.arange(n)/n)**2,t,.05,0,.2)
for i in range(7):put(noise(.05,70,200,900),7.2+.55+i*.24,.28,0,.1)  # oranges landing
ir=lambda:rs.randn(int(1.5*R))*np.exp(-np.arange(int(1.5*R))/R*4.2)
from scipy.signal import fftconvolve
s=flt(send,[250,6500],'bandpass')
o=np.stack([L+fftconvolve(s,ir())[:len(L)]*.018,Rr+fftconvolve(s,ir())[:len(L)]*.018],1)[:N]
o=np.stack([sosfilt(butter(2,35,'highpass',fs=R,output='sos'),o[:,i]) for i in(0,1)],1)
o*=np.minimum(1,(np.arange(N)[::-1]/R)/.9)[:,None];o=np.tanh(o/np.percentile(abs(o),99.7)*.8)
wavfile.write('music.wav',R,(o/abs(o).max()*.85*32767).astype('int16'))
for a in range(0,31,2):print(a,round(float(np.sqrt((o[a*R:(a+2)*R]**2).mean())),3),end=' | ')
