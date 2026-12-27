terraform {
    backend "s3" {
        bucket         = "Studyhub-terraform-state"
        key            = "terraform/backend"
        region         = "ap-southeast-1"
    }
}