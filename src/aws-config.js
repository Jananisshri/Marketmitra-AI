const awsConfig = {
    Auth: {
        Cognito: {
            userPoolId: "ap-south-1_lemDNdiOG",
            userPoolClientId: "46luqgp4ituibqfjr58390cjo2",
            loginWith: {
                email: true,
            },
        }
    }
}

export default awsConfig
