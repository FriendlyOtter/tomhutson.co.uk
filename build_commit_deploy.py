import os
import sys
import requests

os.system('cd /Users/tom/gatsby-blog')

os.system('gatsby build')

os.system('cd public')

os.system('git add --all :/')

os.system('git commit -am' + sys.argv[1])

os.system('git push')

r = requests.get('https://api.render.com/deploy/srv-bursn1f93em29cgd2v6g?key=-ISL14WKtTY')

print(r.text)

