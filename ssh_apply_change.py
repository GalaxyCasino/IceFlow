import paramiko

def update_file(sftp, filepath):
    print(f"Reading file: {filepath}...")
    try:
        with sftp.file(filepath, "r") as f:
            content = f.read().decode('utf-8')
            
        target = """          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => navigate('/login')} className="hidden sm:inline-flex">
              {t('login')}
            </Button>
            <Button size="sm" onClick={() => navigate('/login')} className="bg-[#008891] hover:bg-[#006d74] text-white">
              {t('get_started')}
            </Button>
          </div>"""
          
        replacement = """          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>
              {t('login')}
            </Button>
          </div>"""
          
        if target in content:
            new_content = content.replace(target, replacement)
            with sftp.file(filepath, "w") as f:
                f.write(new_content.encode('utf-8'))
            print(f"SUCCESS: Successfully updated {filepath}")
            return True
        else:
            # Let's try with line endings or check if it matches with slightly different whitespace
            print(f"WARNING: Target content not found in {filepath}. Let's try with windows/linux line endings.")
            # Let's normalize line endings
            target_norm = target.replace('\r\n', '\n').strip()
            content_norm = content.replace('\r\n', '\n')
            if target_norm in content_norm:
                new_content_norm = content_norm.replace(target_norm, replacement.replace('\r\n', '\n').strip())
                with sftp.file(filepath, "w") as f:
                    f.write(new_content_norm.encode('utf-8'))
                print(f"SUCCESS: Successfully updated {filepath} (normalized)")
                return True
            else:
                print(f"ERROR: Target content still not found in {filepath}!")
                return False
    except Exception as e:
        print(f"Failed to process {filepath}: {e}")
        return False

def main():
    ssh = paramiko.SSHClient()
    ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    
    ip = "103.227.84.133"
    username = "root"
    password = "n5RwABNWjqIDaHNA"
    
    print(f"Connecting to {ip}...")
    try:
        ssh.connect(ip, username=username, password=password, timeout=15)
        print("Connected successfully!")
        
        sftp = ssh.open_sftp()
        
        paths = [
            "/var/www/tibbuy/frontend/src/pages/LandingPage.tsx",
            "/root/tibbuy/frontend/src/pages/LandingPage.tsx",
            "/opt/tibbuy/frontend/src/pages/LandingPage.tsx"
        ]
        
        for filepath in paths:
            update_file(sftp, filepath)
            
        sftp.close()
    except Exception as e:
        print(f"Error: {e}")
    finally:
        ssh.close()

if __name__ == '__main__':
    main()
