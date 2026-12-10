# devops-cicd-node.js-t1
Automate Code Deployment Using CI/CD Pipeline (GitHub Actions)


# Node.js CI/CD Pipeline using GitHub Actions

## DevOps Internship -- Task 1

## 1. Objective

Set up a CI/CD pipeline to build and deploy a web application using
GitHub Actions.

## 2. Tools Used

-   GitHub
-   GitHub Actions
-   Node.js
-   Docker
-   Docker Hub

## 3. Project Description

This project uses a sample Node.js application to demonstrate an
automated CI/CD process.

The application source code is stored in GitHub. When code is pushed to
the `main` branch, GitHub Actions automatically runs the pipeline.

The pipeline performs these main steps:

1.  Test the Node.js application.
2.  Build a Docker image.
3.  Push the Docker image to Docker Hub.

## 4. Repository Structure

``` text
devops-cicd-node.js-t1/
├── .github/
│   └── workflows/
│       └── main.yaml
├── src/
│   ├── routes/
│   ├── services/
│   └── server.js
├── tests/
│   └── incidents.test.js
├── .dockerignore
├── Dockerfile
├── package.json
└── README.md
```

## 5. CI/CD Pipeline

The workflow configuration is stored in:

``` text
.github/workflows/main.yaml
```

The workflow is triggered when code is pushed to the `main` branch. It
also runs for pull requests targeting `main`, but the Docker build and
publishing job runs only for push events.

### Pipeline steps

1.  **Checkout code:** GitHub Actions checks out the repository.
2.  **Set up Node.js:** Configures the Node.js environment.
3.  **Install dependencies:** Runs `npm install`.
4.  **Test:** Runs `npm test`.
5.  **Build:** Builds the application Docker image.
6.  **Push:** Authenticates with Docker Hub and pushes the image.

The build and push job runs only after the test job succeeds.

### Pipeline flow

``` text
Developer pushes code to GitHub
              |
              v
       GitHub Actions
              |
              v
        Checkout code
              |
              v
       Setup Node.js
              |
              v
     Install dependencies
              |
              v
        Run tests
              |
              v
      Build Docker image
              |
              v
      Login to Docker Hub
              |
              v
      Push Docker image
              |
              v
          Docker Hub
```

## 6. Docker Image

The application is packaged using the `Dockerfile`.

Docker Hub repository:

https://hub.docker.com/r/saiseeram1/opsdesk

The pipeline publishes these image tags:

``` text
saiseeram1/opsdesk:latest
saiseeram1/opsdesk:<github-commit-sha>
```

The `latest` tag refers to the latest published image. The commit-SHA
tag identifies the source-code revision used to build the image.

## 7. GitHub Secrets

Docker Hub credentials are configured as GitHub repository secrets:

-   `DOCKERHUB_USERNAME`
-   `DOCKERHUB_TOKEN`

These secrets are used by the workflow to authenticate with Docker Hub.
Credentials are not stored directly in the workflow file.

## 8. Running the Application Locally

Clone the repository:

``` bash
git clone https://github.com/saiseeram23/devops-cicd-node.js-t1.git
cd devops-cicd-node.js-t1
```

Install dependencies:

``` bash
npm install
```

Run tests:

``` bash
npm test
```

Start the application:

``` bash
npm start
```

## 9. Run the Docker Image Locally

Build the image:

``` bash
docker build -t opsdesk:latest .
```

Run the container (the port mapping assumes the application listens on
port 3000):

``` bash
docker run -d -p 3000:3000 --name opsdesk opsdesk:latest
```

Check the running container:

``` bash
docker ps
```

## 10. Additional Security Scan

As an additional step beyond the core task requirements, Trivy is
installed in the GitHub Actions runner and used to scan the Docker image
for HIGH and CRITICAL vulnerabilities.

The current scan command is:

``` bash
trivy image --exit-code 0 --ignore-unfixed --severity HIGH,CRITICAL saiseeram1/opsdesk:latest
```

The current `--exit-code 0` setting allows the pipeline to continue even
if vulnerabilities are reported.

## 11. Issues Faced and Troubleshooting

During implementation, I faced a few configuration and setup issues. I investigated the errors, corrected the configuration, and reran the workflow to verify the fixes.

| Issue | Troubleshooting and resolution |
|---|---|
| GitHub Actions was not running / could not initially be enabled for the repository. | I checked the repository's Actions settings and workflow location. I confirmed that the workflow file was placed under `.github/workflows/` and committed to the repository. I then retried the workflow from the Actions tab. |
| `npm: command not found` in the local Git Bash terminal. | Node.js and npm were not available in that local terminal environment. For the CI pipeline, I configured the workflow to set up Node.js on the GitHub-hosted runner before installing dependencies and running tests. |
| Empty folders such as `tests` did not appear in GitHub. | Git does not track empty directories. I added the required test file inside the `tests` folder so Git could include the folder and its contents in the repository. |
| `package.json` produced an `EJSONPARSE` error. | I checked the JSON structure and corrected the file so it contained valid JSON, including properly placed braces, commas, and scripts. I reran the workflow after committing the correction. |
| Trivy GitHub Action could not be resolved. | The workflow returned an error while trying to resolve the Trivy Action. I changed the approach to install the Trivy CLI directly on the GitHub Actions runner and run the image scan from the workflow. |
| Docker Hub login or image naming failed because the username/image tag was incorrect. | I checked the Docker Hub repository name and corrected the image reference to `saiseeram1/opsdesk`. I also checked that `DOCKERHUB_USERNAME` contained only the Docker Hub username, not the `docker login` command. |
| Docker Hub credentials were not being accepted by the workflow. | I configured `DOCKERHUB_USERNAME` and `DOCKERHUB_TOKEN` as GitHub repository secrets and referenced those secrets in the workflow instead of hardcoding credentials. |
| Git push was rejected due to repository permissions/authentication. | I checked that I was authenticated to GitHub using an account with access to the target repository and corrected the GitHub authentication before pushing again. |

**Security note:** Docker Hub access tokens should be treated like passwords. They must be stored as GitHub secrets and must never be committed to the repository or shared in screenshots. If a token is exposed, revoke it and create a replacement.

**Final troubleshooting verification:** After applying the fixes, I reran the GitHub Actions workflow. The Node.js test job and Docker build/scan/push job completed successfully, and the image was published to Docker Hub.

## 12. Verification

The successful GitHub Actions run shows that:

-   Node.js tests completed successfully.
-   The Docker image was built successfully.
-   The Trivy scan step completed.
-   Docker Hub authentication succeeded.
-   The Docker image was pushed to Docker Hub.

Check the repository and workflow here:

-   GitHub repository:
    https://github.com/saiseeram23/devops-cicd-node.js-t1
-   GitHub Actions:
    https://github.com/saiseeram23/devops-cicd-node.js-t1/actions
-   Docker Hub: https://hub.docker.com/r/saiseeram1/opsdesk

## 13. Conclusion

This task demonstrates an automated CI/CD pipeline for a Node.js
application using GitHub Actions and Docker.

The pipeline automates application testing, Docker image building, and
publishing the image to Docker Hub when code is pushed to the `main`
branch. Troubleshooting the setup issues also provided practical
experience with GitHub repository permissions, workflow configuration,
Node.js setup, Docker image naming, and secure handling of credentials.

------------------------------------------------------------------------

**Project:** Node.js CI/CD Pipeline\
**Task:** DevOps Internship -- Task 1\
**Repository:** `saiseeram23/devops-cicd-node.js-t1`
