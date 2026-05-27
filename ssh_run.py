import paramiko
import sys

def run_ssh_cmd(cmd):
    ssh = paramiko.SSHClient()
    ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    
    ip = "103.227.84.133"
    username = "root"
    password = "n5RwABNWjqIDaHNA"
    
    try:
        ssh.connect(ip, username=username, password=password, timeout=15)
        stdin, stdout, stderr = ssh.exec_command(cmd)
        
        # Read as bytes first to avoid encoding crashes
        out_bytes = stdout.read()
        err_bytes = stderr.read()
        
        # Decode using replace to be extremely safe
        out = out_bytes.decode('utf-8', errors='replace')
        err = err_bytes.decode('utf-8', errors='replace')
        
        return out, err
    except Exception as e:
        return "", str(e)
    finally:
        ssh.close()

def main():
    if len(sys.argv) < 2:
        print("Usage: python ssh_run.py <command>")
        return
        
    cmd = sys.argv[1]
    print(f"Running on VPS: {cmd}")
    out, err = run_ssh_cmd(cmd)
    
    # Safe printing using sys.stdout.buffer
    if out:
        sys.stdout.buffer.write(b"STDOUT:\n")
        sys.stdout.buffer.write(out.encode('utf-8'))
        sys.stdout.buffer.write(b"\n")
    if err:
        sys.stdout.buffer.write(b"STDERR:\n")
        sys.stdout.buffer.write(err.encode('utf-8'))
        sys.stdout.buffer.write(b"\n")

if __name__ == '__main__':
    main()
