# Node.js Version Management

## Automatic Node Version Switching

This project requires Node.js version **20.19.4** or higher.

### Quick Setup:

1. **Install nvm** (if not already installed):

   ```bash
   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
   ```

2. **Use the correct Node version**:

   ```bash
   nvm use
   # or manually install if needed
   nvm install 20.19.4
   nvm use 20.19.4
   ```

3. **Auto-switch Node version** (Optional):
   Add this to your `~/.zshrc` or `~/.bashrc`:

   ```bash
   # Auto-switch Node version based on .nvmrc
   autoload -U add-zsh-hook
   load-nvmrc() {
     local node_version="$(nvm version)"
     local nvmrc_path="$(nvm_find_nvmrc)"
     if [ -n "$nvmrc_path" ]; then
       local nvmrc_node_version=$(nvm version "$(cat "${nvmrc_path}")")
       if [ "$nvmrc_node_version" = "N/A" ]; then
         nvm install
       elif [ "$nvmrc_node_version" != "$node_version" ]; then
         nvm use
       fi
     fi
   }
   add-zsh-hook chpwd load-nvmrc
   load-nvmrc
   ```

4. **Restart terminal** or run:
   ```bash
   source ~/.zshrc
   ```

### Manual Setup:

If you prefer manual control:

```bash
nvm use 20.19.4
yarn install
```

### Verify Installation:

```bash
node -v  # Should show v20.19.4 or higher
yarn -v  # Should work without errors
```
