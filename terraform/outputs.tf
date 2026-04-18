output "ip_address" {
  value = digitalocean_droplet.api.ipv4_address
}