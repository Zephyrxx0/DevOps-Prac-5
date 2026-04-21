pipeline {
  agent any

  tools {
    nodejs 'node20'
  }

  environment {
    DEPLOY_DIR = '/var/www/practical-5'
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Setup Node') {
      steps {
        script {
          if (isUnix()) {
            sh 'node --version'
            sh 'npm --version'
          } else {
            bat 'node --version'
            bat 'npm --version'
          }
        }
      }
    }

    stage('Install Dependencies') {
      steps {
        script {
          if (isUnix()) {
            sh 'npm ci'
          } else {
            bat 'npm ci'
          }
        }
      }
    }

    stage('Lint') {
      steps {
        script {
          if (isUnix()) {
            sh 'npm run lint'
          } else {
            bat 'npm run lint'
          }
        }
      }
    }

    stage('Test') {
      steps {
        script {
          if (isUnix()) {
            sh 'npm run test'
          } else {
            bat 'npm run test'
          }
        }
      }
    }

    stage('Build') {
      steps {
        script {
          if (isUnix()) {
            sh 'npm run build'
          } else {
            bat 'npm run build'
          }
        }
      }
    }

    stage('Archive Build') {
      steps {
        archiveArtifacts artifacts: 'dist/**', fingerprint: true
      }
    }

    stage('Deploy (Main Branch Only)') {
      when {
        branch 'main'
      }
      steps {
        script {
          if (isUnix()) {
            sh "mkdir -p ${DEPLOY_DIR}"
            sh "cp -r dist/* ${DEPLOY_DIR}/"
          } else {
            bat 'if not exist C:\\inetpub\\wwwroot\\practical-5 mkdir C:\\inetpub\\wwwroot\\practical-5'
            bat 'xcopy /E /Y dist\\* C:\\inetpub\\wwwroot\\practical-5\\'
          }
        }
      }
    }
  }

  post {
    always {
      echo 'Pipeline finished.'
    }
    success {
      echo 'Build, test, and deploy completed successfully.'
    }
    failure {
      echo 'Pipeline failed. Check stage logs.'
    }
  }
}
