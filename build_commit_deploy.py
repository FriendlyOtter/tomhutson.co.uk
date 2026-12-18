"""Build the site, publish it to the deploy repo's main branch, and trigger Render.

Usage: python3 build_commit_deploy.py "commit message"

Needs RENDER_DEPLOY_HOOK (the full Render deploy hook URL) in .env or the environment.
"""
import os
import subprocess
import sys
import urllib.request

ROOT = os.path.dirname(os.path.abspath(__file__))
DEPLOY_DIR = os.path.join(ROOT, 'tomhutson.co.uk')


def load_env():
    path = os.path.join(ROOT, '.env')
    if not os.path.exists(path):
        return
    with open(path) as f:
        for line in f:
            line = line.strip()
            if line and not line.startswith('#') and '=' in line:
                key, value = line.split('=', 1)
                os.environ.setdefault(key.strip(), value.strip().strip('"\''))


def run(cmd, cwd=ROOT, env=None):
    print('$ ' + ' '.join(cmd))
    subprocess.run(cmd, cwd=cwd, env=env, check=True)


def main():
    if len(sys.argv) < 2:
        sys.exit('Usage: python3 build_commit_deploy.py "commit message"')
    load_env()
    hook = os.environ.get('RENDER_DEPLOY_HOOK')

    build_env = dict(os.environ, NODE_OPTIONS='--openssl-legacy-provider')
    run(['node', 'scripts/get-about'])
    run(['npx', 'gatsby', 'build'], env=build_env)

    run(['rsync', '-a', '--delete', '--exclude=.git', '--exclude=.DS_Store',
         'public/', DEPLOY_DIR + '/'])
    run(['git', 'add', '-A'], cwd=DEPLOY_DIR)
    if subprocess.run(['git', 'diff', '--cached', '--quiet'], cwd=DEPLOY_DIR).returncode == 0:
        print('No changes in the build; nothing to commit.')
    else:
        run(['git', 'commit', '-m', sys.argv[1]], cwd=DEPLOY_DIR)
        run(['git', 'push', 'origin', 'main'], cwd=DEPLOY_DIR)

    if hook:
        with urllib.request.urlopen(hook) as r:
            print('Render deploy triggered:', r.read().decode())
    else:
        print('RENDER_DEPLOY_HOOK not set: deploy the latest commit from the Render dashboard.')


if __name__ == '__main__':
    main()
