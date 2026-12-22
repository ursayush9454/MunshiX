import re,glob,json
M=re.compile(r"\b(hai|hain|ka|ki|ke|ko|se|aur|karein|karta|karte|nahi|kya|aap|aapka|aapke|aapki|par|bhi|wala|wali|walon|yahan|apne|jaata|sakte|hum|humse|dein|bhejein|likhein|chahiye|ho|jodein|banayein|bharein|baat|maangein|mein|me|liye|raha|karwayein|hoti|hote|milta|hisaab|kab|koi|chunein|bachayein|jaane|hone|hoga|hogi)\b",re.I)
S=[]
for f in sorted(glob.glob('*.html'))+['js/data.js','js/script.js']:
    s=open(f).read()
    if f.endswith('html'): c=re.findall(r'>([^<>]+)<',s)+re.findall(r'(?:placeholder|aria-label|content)="([^"]+)"',s)
    elif 'data' in f: c=[p for q in re.findall(r"'([^'\n]*)'",s) for p in [q]]
    else: c=[x for t in re.findall(r"'([^'\n]*)'|`([^`\n]*)`",s) for x in t if x]+re.findall(r'>([^<>$`]+)<',s)
    for x in c:
        if M.search(x) and '$(' not in x and x not in S and not ('<' in x): S.append(x)
json.dump(S,open('/home/claude/s.json','w'))
for i,x in enumerate(S): print(i,x)
