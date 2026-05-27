import paramiko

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
        
        commands = [
            "echo === NGINX SITES ===",
            "ls -la /etc/nginx/sites-enabled/ 2>/dev/null",
            "cat /etc/nginx/sites-enabled/* 2>/dev/null",
            "echo === PM2 LIST ===",
            "pm2 list 2>/dev/null || npx pm2 list 2>/dev/null",
            "echo === RUNNING NODE PROCESSES ===",
            "ps aux | grep node",
            "echo === TIBBUY DIRS TIMESTAMPS ===",
            "ls -ld /root/tibbuy /var/www/tibbuy /opt/tibbuy 2>/dev/null",
            "echo === CHECKING GIT STATUS FOR ALL DIRS ===",
            "cd /root/tibbuy && git status 2>/dev/null && cd - >/dev/null",
            "cd /var/www/tibbuy && git status 2>/dev/null && cd - >/dev/null",
            "cd /opt/tibbuy && git status 2>/dev/null && cd - >/dev/null",
        ]
        
        for cmd in commands:
            print(f"\nRunning: {cmd}")
            stdin, stdout, stderr = ssh.exec_command(cmd)
            out = stdout.read().decode('utf-8', errors='ignore')
            err = stderr.read().decode('utf-8', errors='ignore')
            if out:
                print(out)
            if err:
                print(f"ERROR: {err}")
                
    except Exception as e:
        print(f"Failed to connect or execute: {e}")
    finally:
        ssh.close()

if __name__ == '__main__':
    main()
