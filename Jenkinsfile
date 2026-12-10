pipeline {
    agent any

    tools {
        nodejs "NodeJS-20"
    }

    environment {
        DEPLOY_DIR = "/var/www/nusaroom"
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

                    # Hentikan instance serve lama pada port 3000 jika ada
                    pkill -f "serve.*${APP_PORT}" || true

                    # Jalankan serve di background dan cegah Jenkins mematikan child process
                    BUILD_ID=dontKillMe nohup npx --yes serve -s ${DEPLOY_DIR} -l tcp://0.0.0.0:${APP_PORT} > ${DEPLOY_DIR}/serve.log 2>&1 &

                    # Tunggu sebentar lalu cek apakah server aktif di port 3000
                    sleep 3
                    curl -I http://127.0.0.1:${APP_PORT}
                '''
            }
        }
    }

    post {
        success {
            echo "Build dan Deploy nusaroom ke ${DEPLOY_DIR} (port ${APP_PORT}) berhasil!"
        }
        failure {
            echo 'Pipeline gagal. Periksa log console di atas.'
        }
    }
}