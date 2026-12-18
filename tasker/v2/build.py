# Builds tasker/v2/pilot.js = v1 tasker.js (data, sync, rules) + pilot-src.js (v2 interface), inside the same closure.
import os
d=os.path.dirname(os.path.abspath(__file__))
v1=open(os.path.join(d,'..','tasker.js')).read().rstrip()
assert v1.endswith('})();')
src=open(os.path.join(d,'pilot-src.js')).read()
open(os.path.join(d,'pilot.js'),'w').write(v1[:-len('})();')]+'\n'+src+'\n})();\n')
print('built',len(v1)+len(src))
