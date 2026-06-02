# Xceler Service – Backend Application

## Overview

**Xceler Service** is the backend application for the Xceler platform.  
It is deployed on **Kubernetes** using **Helm** and delivered via a **Jenkins CI/CD pipeline**.

The service is exposed internally using a **ClusterIP** Kubernetes Service and is consumed by the Xceler UI within the same namespace.

---

## Tech Stack

- Backend: Java / Spring Boot
- Build Tool: Maven
- Containerization: Docker
- CI/CD: Jenkins
- Registry: Amazon ECR
- Orchestration: Kubernetes
- Package Manager: Helm
- Cloud: AWS (EKS, ECR, S3)

---

## Repository Structure

```
xceler-service/
├── helm/
│   └── xceler-service/
│       ├── Chart.yaml
│       ├── values.yaml
│       └── templates/
│           ├── deployment.yaml
│           └── service.yaml
├── Dockerfile
├── Jenkinsfile
├── src/
└── README.md
```

---

## Docker Image

### Build Image Locally
```bash
docker build -t xceler-service .
```

### Image Naming Convention
```
<account-id>.dkr.ecr.<region>.amazonaws.com/xceler-services:<build-number>
```

Example:
```
979668027692.dkr.ecr.ap-south-1.amazonaws.com/xceler-services:12
```

---

## CI/CD Pipeline (Jenkins)

Pipeline stages:

1. Checkout source code from AWS CodeCommit  
2. Build Docker image  
3. Authenticate to Amazon ECR  
4. Push image to ECR  
5. Fetch kubeconfig from S3  
6. Deploy service using Helm  

Pipeline Agent:
```
FRONTEND-JENKINS-AGENT
```

---

## Kubernetes Deployment

### Namespace
```
devops-platform
```

### Helm Release Name
```
xceler-service-t
```

### Kubernetes Service Name
```
xceler-service-t-xceler-service-t
```

> This name is generated using Helm `fullname` helper and is consistent across
> Service, Deployment, and Pods.

---

## Service Configuration

- Service Type: `ClusterIP`
- Service Port: `8080`
```
xceler-service-t-xceler-service-t.devops-platform.svc.cluster.local
```

---

## Health & Verification

### Check Pods
```bash
kubectl get pods -n devops-platform
```

Expected:
```
xceler-service-t-xceler-service-t-xxxxx   Running
```

---

### Check Service Endpoints
```bash
kubectl get endpoints -n devops-platform
```

Expected:
```
xceler-service-t-xceler-service-t   <pod-ip>:8080
```

---

### View Logs
```bash
kubectl logs -n devops-platform deploy/xceler-service-t-xceler-service-t
```

---

## External Access (Debug Only)

The backend is not exposed externally by default.

### Port Forward
```bash
kubectl port-forward -n devops-platform deploy/xceler-service-t 8080:8080
```

Access locally:
```
http://localhost:8080
```

---

## Current Status

- Backend pod is running
- Service is reachable inside cluster
- Naming is verbose but consistent
- System is stable for current usage

---

## Summary

Xceler Service is correctly deployed, internally accessible, and fully integrated with the UI.  
The current setup prioritizes stability and consistency over naming optimization.
