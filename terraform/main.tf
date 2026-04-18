terraform {
  required_providers {
    digitalocean = {
      source  = "digitalocean/digitalocean"
      version = "~> 2.0"
    }
  }
}

provider "digitalocean" {
  token = var.do_token
}

data "digitalocean_ssh_key" "default" {
  name = "skypulse-key"
}

resource "digitalocean_droplet" "api" {
  name   = "skypulse-api"
  region = "fra1"
  size   = "s-1vcpu-1gb"
  image  = "docker-20-04"

  ssh_keys = [data.digitalocean_ssh_key.default.id]
}