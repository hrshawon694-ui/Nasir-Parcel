# Synthesises all sound effects into public/sfx/*.wav (no external files needed)
import numpy as np, wave, os
SR=44100
out=os.path.join(os.path.dirname(__file__),'..','public','sfx'); os.makedirs(out,exist_ok=True)
rng=np.random.default_rng(7)
def save(n,x,peak=0.8):
    x=np.asarray(x,dtype=np.float64); x=x/(np.max(np.abs(x))+1e-9)*peak
    with wave.open(os.path.join(out,n+'.wav'),'wb') as w:
        w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype(np.int16).tobytes())
def t(d): return np.linspace(0,d,int(SR*d),endpoint=False)
def tone(f,d,dec=8): tt=t(d); return np.sin(2*np.pi*f*tt)*np.exp(-dec*tt)
def sweep(f0,f1,d,dec=10):
    tt=t(d); f=f0+(f1-f0)*tt/d; return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-dec*tt)
def lp(x,k): return np.convolve(x,np.ones(k)/k,mode='same')
def noise(d): return rng.standard_normal(int(SR*d))
def cat(*a): return np.concatenate(a)
def sil(d): return np.zeros(int(SR*d))
def saw(f,d): tt=t(d); return 2*((f*tt)%1)-1
save('pop',sweep(350,900,.14,22))
save('pop2',sweep(700,1200,.10,24))
tt=t(.55); save('whoosh',lp(noise(.55),12)*np.sin(np.pi*tt/.55)**2,.7)
tt=t(.3); save('stamp',tone(70,.3,12)+.7*lp(noise(.3),30)*np.exp(-40*tt))
save('ding',tone(880,.9,5)+.5*tone(1318,.9,6))
save('coin',cat(tone(1318,.08,25),tone(1760,.4,9)))
ring=lambda: (np.sin(2*np.pi*440*t(.4))+np.sin(2*np.pi*480*t(.4)))*(0.6+0.4*np.sign(np.sin(2*np.pi*20*t(.4))))
save('ring',cat(ring(),sil(.2),ring(),sil(.2)))
b=lambda: np.sin(2*np.pi*480*t(.25))*np.minimum(1,t(.25)*80)
save('busy',cat(b(),sil(.2),b(),sil(.2),b()))
tt=t(2.8); save('thunder',(lp(noise(2.8),220)*np.exp(-1.1*tt)+.5*lp(noise(2.8),60)*np.exp(-.8*tt))*np.minimum(1,tt*20))
n=noise(8); r=n-lp(n,40); r=lp(r,3); fd=int(SR*.5); r[:fd]=r[:fd]*np.linspace(0,1,fd)+r[-fd:]*np.linspace(1,0,fd); save('rain',r[:-fd],.6)
save('bell',cat(tone(1046,.35,7),tone(784,.8,5)))
tt=t(3); save('engine',(saw(55,3)+.5*saw(110,3))*(0.7+0.3*np.sin(2*np.pi*17*tt))*np.minimum(1,tt*6)*np.minimum(1,(3-tt)*4),.7)
save('tick',tone(1800,.03,150))
save('success',cat(tone(523,.12,6),tone(659,.12,6),tone(784,.12,6),tone(1046,.7,4)))
tt=t(.4); a=saw(1,.1); 
s1=np.sin(2*np.pi*np.cumsum(330-80*t(.4)/.4)/SR)*np.exp(-3*t(.4)); s2=np.sin(2*np.pi*np.cumsum(280-120*t(.7)/.7)/SR)*np.exp(-3*t(.7))
save('sad',cat(s1,s2),.6)
save('heart',cat(tone(60,.14,22),sil(.08),tone(60,.14,22)))
save('typing',cat(*[cat(tone(2200+rng.integers(-300,300),.025,120),sil(.07+rng.random()*.05)) for _ in range(10)]))
tt=t(.3); save('paper',lp(noise(.3),4)*np.sin(np.pi*tt/.3)**2,.5)
save('thud',tone(90,.22,18)+.3*lp(noise(.22),20)*np.exp(-30*t(.22)))
tt=t(.9); save('sigh',lp(noise(.9),25)*np.sin(np.pi*tt/.9)**2,.4)
print('ok',sorted(os.listdir(out)))
