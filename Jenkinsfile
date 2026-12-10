pipeline {
    agent any

    tools {
        nodejs "NodeJS-20"
    }

    environment {
        DEPLOY_DIR = "/var/www/nusaroom"
        APP_NAME   = "nusaroom"
        APP_PORT   = "3000"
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

                    # Pastikan serve dan pm2 tersedia, lalu restart atau start aplikasi
                    pm2 delete ${APP_NAME} || true
                    pm2 start npx --name "${APP_NAME}" -- serve -s ${DEPLOY_DIR} -l tcp://0.0.0.0:${APP_PORT}
                    pm2 save
                '''
            }
        }
    }

    post {
        success {
            echo "Build dan Deploy ${APP_NAME} ke ${DEPLOY_DIR} (port ${APP_PORT}) berhasil!"
        }
        failure {
            echo 'Pipeline gagal. Periksa log console di atas.'
        }
    }
}