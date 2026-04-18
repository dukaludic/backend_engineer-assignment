# SkyPulse Backend

This repository contains a Node.js API and Terraform configuration for deploying to DigitalOcean.

## Requirements

- Node.js 20+
- npm
- Docker
- Docker Compose
- Terraform 1.5+
- A DigitalOcean account and API token
- An SSH key pair (`ssh_key.pub` and `ssh_key`) in the `terraform/` folder

## Local Development

1. Install dependencies:

   ```bash
   npm install
   ```

2. Seed the database and start the app in one command:

   ```bash
   npm run bootstrap
   ```

   Or run them separately:

   ```bash
   npm run seed
   npm start
   ```

3. For development with watch mode:

   ```bash
   npm run dev
   ```

   Alternatively, run with Docker Compose:

   ```bash
   docker compose up
   ```

4. Test the local API by updating `tests/contract.test.js` with the local server URL:

   ```javascript
   const BASE = `http://localhost:3000`;
   ```

5. Run tests:

   ```bash
   npm run test
   ```

## Setup Cloud

1. Copy your SSH public key into the Terraform folder:

   ```bash
   cp ~/.ssh/id_ed25519.pub terraform/ssh_key.pub
   ```

   OR if it has another name

2. Set your DigitalOcean token in `terraform/terraform.tfvars` or via environment variable:

   ```hcl
   do_token = "your_digitalocean_token"
   ```

   Or export it in your shell:

   ```bash
   export TF_VAR_do_token="your_digitalocean_token"
   ```

3. Initialize Terraform:

   ```bash
   cd terraform
   terraform init
   ```

4. Apply Terraform to create the droplet:

   ```bash
   terraform apply
   ```

   Confirm the changes when prompted.

5. SSH into the created droplet (You will have the IP address in the terraform output):

   ```bash
   ssh root@IP_ADDRESS
   ```

6. Clone the repository on the droplet:

   ```bash
   git clone https://github.com/dukaludic/backend_engineer-assignment.git
   ```

7. Change directory to the project repository:

   ```bash
   cd backend_engineer-assignment
   ```

8. Inside the project repo, run the app with Docker Compose:

   ```bash
   docker compose up -d
   ```

## Testing Digital Ocean instance with local tests

1. The contract test file uses Node's built-in runtime and does not require installing extra dependencies.

2. Update the `BASE` variable in `tests/contract.test.js` to point at the deployed droplet URL.

3. Run tests:

   ```bash
   npm run test
   ```

4. After checking run:

   ```bash
   terraform destroy
   ```

## Notes

I have left .env on in files tracked by git since this is a test assignment. In production that wouldn't be the case.

I have removed comments and relied on self explanatory code.

I have redesigned the API into layers to separate concerns and that each layer has it's own responsibility and the code is testable.

I have optimized the activity service where 3 request could have ran in parallel, instead of waiting for one another.

I would create a database index on location_id to improve the lookup performance of queries that rely on it but the assignment description explicitly stated not to touch original files.

I have added pagination for getAllLocations.

Error handling could be more consistent, but I kept the original response format unchanged because preserving the API contract was the top priority. Any improvements could be added later in a backward-compatible way.

Added graceful error handling for 3rd party services and timeout.
