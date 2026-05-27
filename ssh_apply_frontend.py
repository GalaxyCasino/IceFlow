import paramiko

def update_vps_catalog_page(sftp, filepath):
    print(f"Reading file: {filepath}...")
    try:
        with sftp.file(filepath, "r") as f:
            content = f.read().decode('utf-8')
            
        target = """                            <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
                              Per {product.unitsPerBox && product.unitsPerBox > 1 ? `${product.packageType} (${product.unitsPerBox} ${product.unit}s)` : product.unit} • {followedUpSupplierIds.includes(product.supplierId) ? (
                                isLowStock ? <span className="text-rose-500">{product.stockQuantity} Left</span> : <span>{product.stockQuantity > 100 ? '100+' : product.stockQuantity} Avail.</span>
                              ) : (
                                <span className="blur-[2px] select-none text-[#008891]">Stock Hidden</span>
                              )}
                            </p>
                          </div>
                        ) : (
                          <div className="mt-2 mb-3">
                            <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
                              Stock: {followedUpSupplierIds.includes(product.supplierId) ? (
                                isLowStock ? <span className="text-rose-500">{product.stockQuantity} Left</span> : <span>{product.stockQuantity > 100 ? '100+' : product.stockQuantity} Avail.</span>
                              ) : (
                                <span className="blur-[2px] select-none text-[#008891]">Restricted</span>
                              )}
                            </p>
                          </div>"""
                          
        replacement = """                            <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
                              Per {product.unitsPerBox && product.unitsPerBox > 1 ? `${product.packageType} (${product.unitsPerBox} ${product.unit}s)` : product.unit} • {isLowStock ? <span className="text-rose-500">{product.stockQuantity} Left</span> : <span>{product.stockQuantity > 100 ? '100+' : product.stockQuantity} Avail.</span>}
                            </p>
                          </div>
                        ) : (
                          <div className="mt-2 mb-3">
                            <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
                              Stock: {isLowStock ? <span className="text-rose-500">{product.stockQuantity} Left</span> : <span>{product.stockQuantity > 100 ? '100+' : product.stockQuantity} Avail.</span>}
                            </p>
                          </div>"""
                          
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
        
        catalog_paths = [
            "/var/www/tibbuy/frontend/src/pages/hospital/Catalog.tsx",
            "/root/tibbuy/frontend/src/pages/hospital/Catalog.tsx",
            "/opt/tibbuy/frontend/src/pages/hospital/Catalog.tsx"
        ]
        
        for filepath in catalog_paths:
            update_vps_catalog_page(sftp, filepath)
            
        sftp.close()
    except Exception as e:
        print(f"Error: {e}")
    finally:
        ssh.close()

if __name__ == '__main__':
    main()
