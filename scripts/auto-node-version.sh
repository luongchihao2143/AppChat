#!/bin/bash

# Auto-switch Node.js version script
# Add this to your shell profile (.zshrc, .bashrc, etc.)

# Function to auto-use nvm when entering directory
autoload_nvmrc() {
  local node_version="$(nvm version)"
  local nvmrc_path="$(nvm_find_nvmrc)"

  if [ -n "$nvmrc_path" ]; then
    local nvmrc_node_version=$(nvm version "$(cat "${nvmrc_path}")")

    if [ "$nvmrc_node_version" = "N/A" ]; then
      nvm install
    elif [ "$nvmrc_node_version" != "$node_version" ]; then
      nvm use
    fi
  elif [ "$node_version" != "$(nvm version default)" ]; then
    echo "Reverting to nvm default version"
    nvm use default
  fi
}

# Auto-run when changing directory
add-zsh-hook chpwd autoload_nvmrc
autoload_nvmrc