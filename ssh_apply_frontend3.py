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
        
        # SupplierLayout.tsx targets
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

        layouts = [
            "/var/www/tibbuy/frontend/src/components/SupplierLayout.tsx",
            "/root/tibbuy/frontend/src/components/SupplierLayout.tsx",
            "/opt/tibbuy/frontend/src/components/SupplierLayout.tsx",
            "/var/www/tibbuy/frontend/src/components/AdminLayout.tsx",
            "/root/tibbuy/frontend/src/components/AdminLayout.tsx",
            "/opt/tibbuy/frontend/src/components/AdminLayout.tsx"
        ]
        
        for path in layouts:
            update_file(sftp, path, layout_t1, layout_r1)
            update_file(sftp, path, layout_t2, layout_r2)
            update_file(sftp, path, layout_t3, layout_r3)
            
        sftp.close()
    except Exception as e:
        print(f"Error: {e}")
    finally:
        ssh.close()

if __name__ == '__main__':
    main()
