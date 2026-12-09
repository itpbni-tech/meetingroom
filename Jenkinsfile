pipeline {
    agent any

    tools {
        nodejs "NodeJS-20"
    }

    environment {
        DEPLOY_DIR = "/var/www/nusaroom"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Build') {
            steps {
                sh 'CI=false npm run build'
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    mkdir -p ${DEPLOY_DIR}
                    rm -rf ${DEPLOY_DIR}/*
                    cp -r build/* ${DEPLOY_DIR}/
                '''
            }
        }
    }

    post {
        success {
            echo 'Build dan Deploy React ke /var/www/nusaroom berhasil!'
        }
        failure {
            echo 'Pipeline gagal. Periksa log console di atas.'
        }
    }
}