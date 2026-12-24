"""Regenerate the small January 2026 CGWB observation subset.

Usage: pdftotext -layout January_2026.pdf January_2026.txt
       python scripts/extract_groundwater.py January_2026.txt
Official source: https://cgwb.gov.in/wl_data/January_2026.pdf
Each city has at most eight nearest distinct-coordinate records within 25 km.
The data is a selected monitoring-well sample, not a representative city average.
"""
import csv
import json
import math
import re
import sys
from datetime import datetime
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
CITIES=[
 ('hyderabad',17.385,78.487),('delhi',28.614,77.209),('rajahmundry',17.005,81.787),
 ('visakhapatnam',17.687,83.219),('vijayawada',16.506,80.648),('bengaluru',12.972,77.595),
 ('chennai',13.083,80.271),('mumbai',19.076,72.877),('tirupati',13.628,79.419)
]
PATTERN=re.compile(r'^(.*?)\s+(\d{1,2}\.\d+)\s+(\d{2}\.\d+)\s+(\d{2}-\d{2}-2026)\s+(\d+(?:\.\d+)?)\s*$')
def distance(lat,lon,r):
    p1,p2=map(math.radians,[lat,r['lat']])
    x=math.sin((p2-p1)/2)**2+math.cos(p1)*math.cos(p2)*math.sin(math.radians(r['lon']-lon)/2)**2
    return 6371*2*math.asin(min(1,math.sqrt(x)))
def extract(text):
    rows=[]
    for line in text.splitlines():
        m=PATTERN.match(line)
        if not m: continue
        fields=re.split(r'\s{2,}',m[1].strip())
        if len(fields)!=4: continue
        state,district,block,village=fields
        lat,lon,depth=float(m[2]),float(m[3]),float(m[5])
        if not (0<lat<40 and 60<lon<105 and 0<=depth<250): continue
        rows.append(dict(state=state,district=district,block=block,station=village,lat=lat,lon=lon,date=datetime.strptime(m[4],'%d-%m-%Y').date().isoformat(),depth=depth))
    out={}
    for city,lat,lon in CITIES:
        ranked=sorted([(distance(lat,lon,r),r) for r in rows],key=lambda x:x[0])
        seen=set();nearest=[]
        for km,r in ranked:
            if km>25 or len(nearest)==8: break
            key=(r['lat'],r['lon'],r['date'])
            if key in seen: continue
            seen.add(key)
            nearest.append({**r,'distanceKm':round(km,1)})
        out[city]=nearest
    return out
if __name__=='__main__':
    out=extract(Path(sys.argv[1]).read_text(encoding='utf-8'))
    (ROOT/'lib/observations.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    with (ROOT/'database/datasets/groundwater-observations-jan-2026.csv').open('w',newline='',encoding='utf-8') as f:
        writer=csv.DictWriter(f,fieldnames=['city','state','district','block','station','lat','lon','date','depth','distanceKm'])
        writer.writeheader()
        for city,rs in out.items(): writer.writerows(dict(city=city,**r) for r in rs)
    print('Selected records:',sum(map(len,out.values())))
