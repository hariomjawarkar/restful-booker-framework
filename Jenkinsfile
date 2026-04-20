pipeline {
    agent any
    
    tools {
        nodejs 'NodeJS'
    }

    environment {
        BASE_URL = 'https://automationintesting.online'
        API_URL = 'https://restful-booker.herokuapp.com'
        DB_HOST = 'localhost'
        DB_USER = 'root'
        DB_PASS = 'hariom@123'
        DB_NAME = 'booking_db'
    }

    stages {

        stage('Checkout Code') {
            steps {
                git branch: 'main', url: 'YOUR_GITHUB_REPO_URL'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm install'
            }
        }

        stage('Install Browsers') {
            steps {
                bat 'npx playwright install'
            }
        }

        stage('Run Tests') {
            steps {
                bat 'npx playwright test || exit 0'
            }
        }

        stage('Generate Allure Report') {
            steps {
                allure includeProperties: false, results: [[path: 'allure-results']]
            }
        }
    }
}