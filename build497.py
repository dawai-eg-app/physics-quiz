# -*- coding: utf-8 -*-
import base64, json, io, sys
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
SRC='/tmp/pg498-498.png'
im=Image.open(SRC); W,H=im.size
boxes={
 'e1':(0.055,0.020,0.330,0.192),
 'e2':(0.050,0.195,0.310,0.335),
 'e3':(0.060,0.352,0.320,0.472),
 'e4':(0.060,0.505,0.290,0.605),
 'e5':(0.060,0.615,0.330,0.730),
}
for k,(x0,y0,x1,y1) in boxes.items():
    c=im.crop((int(x0*W),int(y0*H),int(x1*W),int(y1*H)))
    c.save('/downloads/pq_out/prev498_%s.png'%k)
    print(k,c.size)
