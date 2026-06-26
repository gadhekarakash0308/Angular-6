module.exports = {
    'CONSTANTS': {
        'EMAIL_NOTIFCATION': {
            'CHECK_IN': 'Enjoy the ride.. Happy To help',
            'CHECK_OUT': 'Thanks For Visiting.. Hope to see you again',
            'WELCOME': 'Welcome Mr/Ms ',
            'THANKS': 'Thank You Mr/Ms ',
            'INVITATION': 'Invitation Confirmed Mr/Ms ',
            'LOCATION': 'https://goo.gl/maps/Yv5H9qKPgix'
        },
        'API': {
            'getUserActions': '/getUserActions',
            'getCustomerInfo': '/getCustomerInfo',
            'getAllInvitor': '/getAllInvitor',
            'getVisitorDetail': '/getVisitorDetail',
            'setCustomerInfo': '/setCustomerInfo',
            'addVehicle': '/addVehicle',
            'deleteVehicle': '/deleteVehicle',
            'updateVehicle': '/updateVehicle',
            'uploadImage': '/uploadImage',
            'getSubscription': '/getSubscription',
            'subscribePlan': '/subscribePlan',
            'getDD': '/getDD',
            'getMyPlans': '/getMyPlans',
            'createUser': '/createUser',
            'deleteUser': '/deleteUser',
            'getUserList': '/getUserList',
            'getUserDetail': '/getUserDetail',
            'updateUser': '/updateUser',
            'getCustomerCleaningSchedule': '/getCustomerCleaningSchedule'
        },
        'PATH': ['/uploadImage', '/auth', '/register', '/confirm', '/signup', '/login', '/dashboard/user', '/dashboard/profile', '/dashboard/add-vehicle', '/dashboard/my-plan', '/dashboard/subscription', '/dashboard/user-dashboard',
            '/dashboard/report', '/dashboard/conf', '/dashboard/conf/manageuser', '/dashboard/conf/manageaction', '/dashboard/analytics'
        ],
        'UNITS': 'vms-app-super-shared-secret',
        'EMAILCONF': {
            newuser: { key: 'newuser', subject: 'User Created Successfully..' },
            deleteuser: { key: 'deleteuser', subject: 'User Deleted Successfully..' },
            otp: { key: 'otp', subject: 'OTP Confirmation' },
            greeting: { key: 'greeting', subject: 'Greeting From Car Curo' },
            scanwash: { key: 'scanwash', subject: 'Your Car Cleaned..' },
            refercleaner: { key: 'refercleaner', subject: 'Your have been refered for Cleaner Position', cc:['admin@qexsolutions.co.in']},
            feedback : {key:'feedback',subject:'We Appreciate Your Feedback'},
            material : {key:'material',subject:'Material Request'},
            
        },
        'LABELS': {
            'profile': 'profile',
            'RESOLVED': 'Resolved',
            'POSTPONDED': 'Postponed'
        },
        'EMIT_EVENTS': {
            'UPDATEENERGYALERT': 'updateEnergyAlerts'
        },
        'IPADDRESSURL': 'http://192.168.2.6:4201/'
    }
};