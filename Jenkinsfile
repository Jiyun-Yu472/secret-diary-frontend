pipeline {
  agent any

  environment {
    REGISTRY_URL = credentials('docker-registry-url')
    REGISTRY_CREDENTIALS = 'docker-registry-credentials'
    IMAGE_NAME = 'secret-diary/frontend'
    VITE_KEYCLOAK_URL = 'http://localhost:18080'
    VITE_KEYCLOAK_REALM = 'secret-diary'
    VITE_KEYCLOAK_CLIENT_ID = 'secret-diary-frontend'
    VITE_API_BASE_URL = ''
  }

  stages {
    stage('Install') {
      steps {
        sh 'npm ci'
      }
    }

    stage('Build') {
      steps {
        sh 'npm run build'
      }
    }

    stage('Docker Build') {
      steps {
        script {
          dockerImage = docker.build(
            "${IMAGE_NAME}:${BUILD_NUMBER}",
            "--build-arg VITE_KEYCLOAK_URL=${VITE_KEYCLOAK_URL} " +
            "--build-arg VITE_KEYCLOAK_REALM=${VITE_KEYCLOAK_REALM} " +
            "--build-arg VITE_KEYCLOAK_CLIENT_ID=${VITE_KEYCLOAK_CLIENT_ID} " +
            "--build-arg VITE_API_BASE_URL=${VITE_API_BASE_URL} ."
          )
        }
      }
    }

    stage('Docker Push') {
      when {
        branch 'main'
      }
      steps {
        script {
          docker.withRegistry("${REGISTRY_URL}", "${REGISTRY_CREDENTIALS}") {
            dockerImage.push()
            dockerImage.push('latest')
          }
        }
      }
    }
  }
}
