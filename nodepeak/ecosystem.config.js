module.exports = {
    apps: [
        {
            name: 'nodepeak',
            script: './dist/index.js',
            instance: 'max',
            exec_mode: 'cluster',
            env_production: {
                NODE_ENV: 'production',
                PORT: 80,
            },
            env_staging: {
                NODE_ENV: 'staging',
                PORT: 8080,
            }
        }
    ]
}