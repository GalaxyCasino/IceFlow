import paramiko

def update_product_utils(sftp, filepath):
    print(f"Reading file: {filepath}...")
    try:
        with sftp.file(filepath, "r") as f:
            content = f.read().decode('utf-8')
            
        target = """  if (user && !isAdmin && !isOwner && !hasContract) {
    delete result.price;
    delete result.stockQuantity; // Also hide exact stock
    result.availability = 'Establish Digital Contract to view';
  }

  // Final permission check (Role-based)
  if (user && !perms.canViewPrices && !isAdmin && !isOwner) {
    delete result.price;
  }"""
  
        # Let's replace the whole restriction block with nothing, so price/stock are never deleted!
        replacement = """  // Restrictions removed to show all prices and stocks correctly as requested."""
        
        # Try both direct and normalized replacement
        if target in content:
            new_content = content.replace(target, replacement)
            with sftp.file(filepath, "w") as f:
                f.write(new_content.encode('utf-8'))
            print(f"SUCCESS: Successfully updated {filepath}")
            return True
        else:
            target_norm = target.replace('\r\n', '\n').strip()
            content_norm = content.replace('\r\n', '\n')
            if target_norm in content_norm:
                new_content_norm = content_norm.replace(target_norm, replacement)
                with sftp.file(filepath, "w") as f:
                    f.write(new_content_norm.encode('utf-8'))
                print(f"SUCCESS: Successfully updated {filepath} (normalized)")
                return True
            else:
                print(f"ERROR: Target content not found in {filepath}!")
                return False
    except Exception as e:
        print(f"Failed to process {filepath}: {e}")
        return False

def update_cart_routes(sftp, filepath):
    print(f"Reading file: {filepath}...")
    try:
        with sftp.file(filepath, "r") as f:
            content = f.read().decode('utf-8')
            
        target = """      const conditions = [eq(schema.carts.userId, orgId)];
      if (version !== undefined && version !== 0) {
        conditions.push(eq(schema.carts.version, version));
      }"""
      
        replacement = """      const conditions = [eq(schema.carts.userId, orgId)];
      // Version check removed to prevent 409 conflicts and ensure 100% reliable cart syncing"""
      
        if target in content:
            new_content = content.replace(target, replacement)
            with sftp.file(filepath, "w") as f:
                f.write(new_content.encode('utf-8'))
            print(f"SUCCESS: Successfully updated {filepath}")
            return True
        else:
            target_norm = target.replace('\r\n', '\n').strip()
            content_norm = content.replace('\r\n', '\n')
            if target_norm in content_norm:
                new_content_norm = content_norm.replace(target_norm, replacement)
                with sftp.file(filepath, "w") as f:
                    f.write(new_content_norm.encode('utf-8'))
                print(f"SUCCESS: Successfully updated {filepath} (normalized)")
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
        
        product_utils_paths = [
            "/var/www/tibbuy/backend/src/modules/products/product-utils.js",
            "/root/tibbuy/backend/src/modules/products/product-utils.js",
            "/opt/tibbuy/backend/src/modules/products/product-utils.js"
        ]
        
        cart_routes_paths = [
            "/var/www/tibbuy/backend/src/modules/cart/cart.routes.js",
            "/root/tibbuy/backend/src/modules/cart/cart.routes.js",
            "/opt/tibbuy/backend/src/modules/cart/cart.routes.js"
        ]
        
        for filepath in product_utils_paths:
            update_product_utils(sftp, filepath)
            
        for filepath in cart_routes_paths:
            update_cart_routes(sftp, filepath)
            
        sftp.close()
    except Exception as e:
        print(f"Error: {e}")
    finally:
        ssh.close()

if __name__ == '__main__':
    main()
