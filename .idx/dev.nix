{ pkgs, ... }: {
  # 1. Update the channel to a modern release
  channel = "stable-24.11"; 
  
  packages = [
    # 2. Tell Nix to install Node 22 specifically
    pkgs.nodejs_22 
  ];
  
  idx = {
    extensions = [
      "vscodevim.vim"
    ];
    workspace = {
      onCreate = {
        npm-install = "npm install";
      };
    };
    previews = {
      enable = true;
      previews = {
        web = {
          command = ["npm" "run" "dev" "--" "--port" "$PORT" "--host" "0.0.0.0"];
          manager = "web";
        };
      };
    };
  };
}