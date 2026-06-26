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
            'uploadCleanerImage': '/uploadCleanerImage',
            'getSubscription': '/getSubscription',
            'setSubscription':'/setSubscription',
            'deleteSubscription':'/deleteSubscription',
            'updateSubscription':'/updateSubscription',
            'subscribePlan':'/subscribePlan',
            'getDD': '/getDD',
            'setDD':'/setDD',
            'getMyPlans': '/getMyPlans',
            'wallet':'/wallet',
            'updateWalletOffer':'/updateWalletOffer',
            'createUser': '/createUser',
            'deleteUser': '/deleteUser',
            'updateUser':'/updateUser',
            'updateUserDetails':'/updateUserDetails',
            'getCleanerList':'/getCleanerList',
            'getCleanerDetails':'/getCleanerDetails',
            'getUserList': '/getUserList',
            'sendGreeting':'/sendGreeting',
            'getUserDetail': '/getUserDetail',
            'updateUser': '/updateUser',
            'getCustomerList':'/getCustomerList',
            'getCustomerData':'/getCustomerData',
            'getCustomerCleaningSchedule': '/getCustomerCleaningSchedule'
        },
        'PATH': ['/callback','/uploadImage', '/auth', '/register', '/confirm', '/resetOtp','/confirmPassword', '/signup', '/login', '/dashboard/user', '/dashboard/profile', '/dashboard/add-vehicle', '/dashboard/my-plan', '/dashboard/subscription', '/dashboard/user-dashboard', '/dashboard/customer-feedback',
        '/dashboard/about-carcuro','/notifications','/dashboard/customer-referral','/dashboard/report', '/dashboard/conf', '/dashboard/conf/manageuser', '/dashboard/conf/manageaction', '/dashboard/analytics'
        ],
        'UNITS': 'vms-app-super-shared-secret',
        'EMAILCONF':{
            subscribePlan : {key:'subscribe',subject:'Subscription Successfull..'},
            otp : {key:'otp',subject:'OTP Confirmation'},
            offer : {key:'offer',subject:'Offer Amount Credited to Wallet', cc:'admin@qexsolutions.co.in'},
            feedback : {key:'feedback',subject:'We Appreciate Your Feedback', cc:'admin@qexsolutions.co.in'},
            refercustomer : {key:'refercustomer',subject:'You have been just reffered', cc:['admin@qexsolutions.co.in']},
            unSubscribePlan : {key:'unSubscribePlan',subject:'Sad to Hear you wants to Unsubscribe', cc:'admin@qexsolutions.co.in'},
            closefeedback:{key:'closefeedback',subject:'We always value your feedback'},
            
        },
        'LABELS': {
            'profile': 'profile',
            'RESOLVED': 'Resolved',
            'POSTPONDED': 'Postponed'
        },
        
        'MESSAGEURL':'http://api.mvaayoo.com/mvaayooapi/MessageCompose?user=info@carcuro.in:Carbon@12&senderID=TEST%20SMS&dcs=0&state=4&receipientno=',
        'EMIT_EVENTS': {
            'UPDATEENERGYALERT': 'updateEnergyAlerts'
        },
        'IPADDRESSURL': 'http://192.168.43.228:4201/',
        'NOTIFY':{
            "REGISTER": "Registration Successful",
            "UPLOAD":"Photos uploaded successfully",
            "ADDVEHICLE":"Vehicle Added Succesfully",
            "UPDATEVEHICLE":"Vehicle Updated Succesfully",
            "DELETEVEHICLE":"Vehicle Deleted Succesfully",
            "PLANSUBSCRIBE":"Plan Subscribed with Subscription Id",
            "INTERSUBSCRIBE":"On Demand Request Raised with Id"
        }
    }
};