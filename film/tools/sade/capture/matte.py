import sys,json,glob,os
import numpy as np
from PIL import Image
# alpha from the same picture on black and on white
def matte(b,w):
    b=np.asarray(Image.open(b).convert('RGB')).astype(np.float32);w=np.asarray(Image.open(w).convert('RGB')).astype(np.float32)
    a=1-(w-b).mean(2)/255;a=np.clip(a,0,1);a[a<.012]=0;a[a>.99]=1
    c=np.where(a[...,None]>0,b/np.maximum(a[...,None],1e-3),0)
    return np.dstack([np.clip(c,0,255),a*255]).round().astype(np.uint8)
