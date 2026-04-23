pipeline {
    agent any
    stages {
        stage('Build') {
            steps {
                sh 'docker build -t simple-node-app:latest .'
            }
        }
        stage('Deploy') {
            steps {
                sh 'docker rm -f my-running-app || true'
                // Deploys to the same network as Prometheus!
                sh 'docker run -d -p 8081:3000 --name my-running-app --network cicd-net simple-node-app:latest'
            }
        }
    }
}
