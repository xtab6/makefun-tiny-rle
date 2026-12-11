F=require('fs'),a='/input/',i=F.readdirSync(a)[0],o=F.readFileSync(a+i,'utf8').split('\n').slice(1).map(s=>s.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n')
F.writeFileSync(`/output/${i.slice(0,-2)}out`,o)
