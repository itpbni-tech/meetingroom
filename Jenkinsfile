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
                    set -e
                    mkdir -p ${DEPLOY_DIR}
                    rm -rf ${DEPLOY_DIR}/*
                    cp -r build/* ${DEPLOY_DIR}/

                    # Hentikan instance serve lama jika ada
                    pkill -f "serve.*${APP_PORT}" || true

                    # Jalankan serve (gunakan binary lokal/npx dengan log yang jelas)
                    BUILD_ID=dontKillMe nohup npx --yes serve@14 -s ${DEPLOY_DIR} -l tcp://0.0.0.0:${APP_PORT} > ${DEPLOY_DIR}/serve.log 2>&1 &

                    # Tunggu hingga port 3000 terbuka (maksimal 15 detik)
                    for i in $(seq 1 15); do
                        if curl -s -o /dev/null http://127.0.0.1:${APP_PORT}; then
                            echo "Server aktif di port ${APP_PORT}!"
                            curl -I http://127.0.0.1:${APP_PORT}
                            exit 0
                        fi
                        sleep 1
                    done

                    echo "Gagal start serve pada port ${APP_PORT}. Isi serve.log:"
                    cat ${DEPLOY_DIR}/serve.log || true
                    exit 1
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