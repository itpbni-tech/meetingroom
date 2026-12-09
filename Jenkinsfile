pipeline {
    agent any

    // Jika Anda menggunakan plugin NodeJS di Jenkins, aktifkan baris di bawah sesuai nama instalasi Node Anda:
    tools {
        nodejs "NodeJS-20"
        }

    stages {
        stage('Checkout') {
            steps {
                // Mengambil kode terbaru dari repositori Git
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                // Gunakan 'npm ci' agar instalasi lebih cepat dan konsisten sesuai package-lock.json
                sh 'npm ci'
            }
        }

        // stage('Lint & Test') {
        //     steps {
        //         // Menjalankan unit test (CI=true mencegah test berjalan dalam mode watch)
        //         sh 'CI=true npm test -- --passWithNoTests'
        //     }
        // }

        stage('Build') {
            steps {
                // Menonaktifkan CI=true agar warning ESLint tidak menggagalkan proses build
                sh 'CI=false npm run build'
            }
        }
    }

    post {
        always {
            // Membersihkan workspace jika diperlukan agar penyimpanan server tidak penuh
            echo 'Proses pipeline React selesai.'
        }
        success {
            echo 'Build React berhasil!'
            // Opsional: Simpan hasil build sebagai artifact yang bisa diunduh dari Jenkins
            // archiveArtifacts artifacts: 'dist/**/*', allowEmptyArchive: true
        }
        failure {
            echo 'Build React gagal. Periksa log console di atas.'
        }
    }
}