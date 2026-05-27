import paramiko

def update_product_utils_robust(sftp, filepath):
    print(f"Reading file: {filepath}...")
    try:
        with sftp.file(filepath, "r") as f:
            content = f.read().decode('utf-8')
            
        modified = False
        
        # Comment out the price delete
        if "delete result.price;" in content:
            content = content.replace("delete result.price;", "// delete result.price;")
            modified = True
            
        # Comment out the stockQuantity delete
        if "delete result.stockQuantity;" in content:
            content = content.replace("delete result.stockQuantity;", "// delete result.stockQuantity;")
            modified = True
            
        if modified:
            with sftp.file(filepath, "w") as f:
                f.write(content.encode('utf-8'))
            print(f"SUCCESS: Robustly updated {filepath}")
            return True
        else:
            print(f"No changes needed or target delete statements not found in {filepath}")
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
        
        product_utils_paths = [
            "/var/www/tibbuy/backend/src/modules/products/product-utils.js",
            "/root/tibbuy/backend/src/modules/products/product-utils.js",
            "/opt/tibbuy/backend/src/modules/products/product-utils.js"
        ]
        
        for filepath in product_utils_paths:
            update_product_utils_robust(sftp, filepath)
            
        sftp.close()
    except Exception as e:
        print(f"Error: {e}")
    finally:
        ssh.close()

if __name__ == '__main__':
    main()
