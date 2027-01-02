const cron = require('node-cron');

const initializeCronJobs = () => {
    console.log("Cron job is initialized")

    cron.schedule('0 8,20 * * *', async () => {
        try {
            console.log('Cron job started');

            // Call your existing service or controller logic here

            console.log('Cron job completed');

        } catch (error) {
            console.error('Cron job error:', error);
        }
    }, {
        timezone: 'Asia/Kolkata'
    });

};

module.exports = initializeCronJobs;
