import paramiko

def update_file(sftp, filepath, target, replacement):
    print(f"Reading file: {filepath}...")
    try:
        with sftp.file(filepath, "r") as f:
            content = f.read().decode('utf-8')
            
        if target in content:
            new_content = content.replace(target, replacement)
            with sftp.file(filepath, "w") as f:
                f.write(new_content.encode('utf-8'))
            print(f"SUCCESS: Updated {filepath}")
            return True
        else:
            target_norm = target.replace('\r\n', '\n').strip()
            content_norm = content.replace('\r\n', '\n')
            if target_norm in content_norm:
                new_content_norm = content_norm.replace(target_norm, replacement)
                with sftp.file(filepath, "w") as f:
                    f.write(new_content_norm.encode('utf-8'))
                print(f"SUCCESS: Updated {filepath} (normalized)")
                return True
            else:
                print(f"ERROR: Target content not found in {filepath}!")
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
        
        # 1. Update index.css for pull-to-refresh
        index_target = """  html {
    /* Prevent iOS rubber-band overscroll showing white background */
    overscroll-behavior: none;
    /* Use dynamic viewport height — handles iOS Safari collapsible address bar */
    height: -webkit-fill-available;
  }
  body {
    @apply bg-background text-foreground antialiased;
    font-family: 'Inter', system-ui, sans-serif;
    /* Match html height so React root fills the screen correctly */
    min-height: 100vh;
    min-height: -webkit-fill-available;
    /* Prevent overscroll bounce on body itself */
    overscroll-behavior: none;"""
        
        index_replacement = """  html {
    /* Use dynamic viewport height — handles iOS Safari collapsible address bar */
    height: -webkit-fill-available;
  }
  body {
    @apply bg-background text-foreground antialiased;
    font-family: 'Inter', system-ui, sans-serif;
    /* Match html height so React root fills the screen correctly */
    min-height: 100vh;
    min-height: -webkit-fill-available;"""
        
        # 2. Update HospitalLayout.tsx for clickable logo
        layout_t1 = """      <div className="h-14 flex items-center px-4 border-b border-border">
        <div className="w-6 h-6 rounded bg-[#008891] flex items-center justify-center mr-2">
          <HeartPulse className="w-3.5 h-3.5 text-white" />
        </div>
        <span className="text-base font-semibold tracking-tight">Tibbuy</span>
      </div>"""
        layout_r1 = """      <div 
        className="h-14 flex items-center px-4 border-b border-border cursor-pointer select-none"
        onClick={() => window.location.reload()}
      >
        <div className="w-6 h-6 rounded bg-[#008891] flex items-center justify-center mr-2">
          <HeartPulse className="w-3.5 h-3.5 text-white" />
        </div>
        <span className="text-base font-semibold tracking-tight">Tibbuy</span>
      </div>"""
      
        layout_t2 = """        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-[#008891] flex items-center justify-center">
            <HeartPulse className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="font-semibold tracking-tight text-sm">Tibbuy</span>
        </div>"""
        layout_r2 = """        <div 
          className="flex items-center gap-2 cursor-pointer select-none"
          onClick={() => window.location.reload()}
        >
          <div className="w-6 h-6 rounded bg-[#008891] flex items-center justify-center">
            <HeartPulse className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="font-semibold tracking-tight text-sm">Tibbuy</span>
        </div>"""
        
        layout_t3 = """        <div className="h-14 flex items-center px-3 border-b border-border overflow-hidden">
          <div className="w-6 h-6 rounded bg-[#008891] flex items-center justify-center flex-shrink-0">
            <HeartPulse className="w-3.5 h-3.5 text-white" />
          </div>
          {sidebarOpen && <span className="ml-2 text-sm font-semibold tracking-tight truncate">Tibbuy</span>}"""
        layout_r3 = """        <div className="h-14 flex items-center px-3 border-b border-border overflow-hidden">
          <div 
            className="flex items-center gap-2 cursor-pointer select-none truncate"
            onClick={() => window.location.reload()}
          >
            <div className="w-6 h-6 rounded bg-[#008891] flex items-center justify-center flex-shrink-0">
              <HeartPulse className="w-3.5 h-3.5 text-white" />
            </div>
            {sidebarOpen && <span className="text-sm font-semibold tracking-tight truncate">Tibbuy</span>}
          </div>"""

        # Update index.css
        update_file(sftp, "/var/www/tibbuy/frontend/src/index.css", index_target, index_replacement)
        update_file(sftp, "/root/tibbuy/frontend/src/index.css", index_target, index_replacement)
        update_file(sftp, "/opt/tibbuy/frontend/src/index.css", index_target, index_replacement)
        
        # Update HospitalLayout.tsx
        update_file(sftp, "/var/www/tibbuy/frontend/src/components/HospitalLayout.tsx", layout_t1, layout_r1)
        update_file(sftp, "/root/tibbuy/frontend/src/components/HospitalLayout.tsx", layout_t1, layout_r1)
        update_file(sftp, "/opt/tibbuy/frontend/src/components/HospitalLayout.tsx", layout_t1, layout_r1)
        
        update_file(sftp, "/var/www/tibbuy/frontend/src/components/HospitalLayout.tsx", layout_t2, layout_r2)
        update_file(sftp, "/root/tibbuy/frontend/src/components/HospitalLayout.tsx", layout_t2, layout_r2)
        update_file(sftp, "/opt/tibbuy/frontend/src/components/HospitalLayout.tsx", layout_t2, layout_r2)
        
        update_file(sftp, "/var/www/tibbuy/frontend/src/components/HospitalLayout.tsx", layout_t3, layout_r3)
        update_file(sftp, "/root/tibbuy/frontend/src/components/HospitalLayout.tsx", layout_t3, layout_r3)
        update_file(sftp, "/opt/tibbuy/frontend/src/components/HospitalLayout.tsx", layout_t3, layout_r3)
            
        sftp.close()
    except Exception as e:
        print(f"Error: {e}")
    finally:
        ssh.close()

if __name__ == '__main__':
    main()
