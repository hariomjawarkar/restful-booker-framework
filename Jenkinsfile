pipeline {
    agent any
    
    tools {
        // Updated to match common Jenkins configuration naming or the suggestion 'NodeJs'
        nodejs 'NodeJs'
    }

    environment {
        BASE_URL = 'https://automationintesting.online'
        API_URL = 'https://restful-booker.herokuapp.com'
        DB_HOST = 'localhost'
        DB_USER = 'root'
        DB_PASS = 'hariom@123'
        DB_NAME = 'booking_db'
        CI = 'true'
    }

    stages {
        stage('Checkout Code') {
            steps {
                // Updated with the correct repository URL provided
                git branch: 'main', url: 'https://github.com/hariomjawarkar/restful-booker-framework.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm install'
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                bat 'npx playwright install'
            }
        }

        stage('Run Tests') {
            steps {
                // Run tests and allow the pipeline to proceed to the post section for reporting
                bat 'npm run test:dev'
            }
        }
    }

    post {
        always {
            // Capture Playwright HTML report and other artifacts
            archiveArtifacts artifacts: 'playwright-report/**, allure-results/**', allowEmptyArchive: true
            
            // Generate Allure report if the plugin is installed
            script {
                try {
                    allure includeProperties: false, results: [[path: 'allure-results']]
                } catch (Exception e) {
                    echo "Could not generate Allure report: ${e.message}"
                }
            }
        }
    }
}