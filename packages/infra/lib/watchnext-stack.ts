import * as cdk from 'aws-cdk-lib';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as cloudfront from 'aws-cdk-lib/aws-cloudfront';
import * as origins from 'aws-cdk-lib/aws-cloudfront-origins';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as sns from 'aws-cdk-lib/aws-sns';
import * as cognito from 'aws-cdk-lib/aws-cognito';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as nodejs from 'aws-cdk-lib/aws-lambda-nodejs';
import { Construct } from 'constructs';
import * as path from 'path';

interface WatchNextStackProps extends cdk.StackProps {
  stage: string;
}

export class WatchNextStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: WatchNextStackProps) {
    super(scope, id, props);

    const { stage } = props;
    const isProd = stage === 'prod';

    // S3 Bucket for React App
    const webBucket = new s3.Bucket(this, 'WebAppBucket', {
      bucketName: `watchnext-web-${stage}`,
      websiteIndexDocument: 'index.html',
      websiteErrorDocument: 'index.html',
      publicReadAccess: false,
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
      removalPolicy: isProd ? cdk.RemovalPolicy.RETAIN : cdk.RemovalPolicy.DESTROY,
      autoDeleteObjects: !isProd,
      encryption: s3.BucketEncryption.S3_MANAGED,
      cors: [
        {
          allowedMethods: [s3.HttpMethods.GET],
          allowedOrigins: ['*'],
          allowedHeaders: ['*'],
        },
      ],
    });

    // CloudFront Distribution
    const distribution = new cloudfront.Distribution(this, 'WebDistribution', {
      defaultBehavior: {
        origin: new origins.S3Origin(webBucket),
        viewerProtocolPolicy: cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
        cachePolicy: cloudfront.CachePolicy.CACHING_OPTIMIZED,
        compress: true,
      },
      defaultRootObject: 'index.html',
      errorResponses: [
        {
          httpStatus: 404,
          responseHttpStatus: 200,
          responsePagePath: '/index.html',
          ttl: cdk.Duration.minutes(5),
        },
      ],
      priceClass: cloudfront.PriceClass.PRICE_CLASS_100,
      comment: `WatchNext Web App - ${stage}`,
    });

    // DynamoDB Table (Single-Table Design)
    const table = new dynamodb.Table(this, 'MainTable', {
      tableName: `watchnext-${stage}`,
      partitionKey: { name: 'PK', type: dynamodb.AttributeType.STRING },
      sortKey: { name: 'SK', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: isProd ? cdk.RemovalPolicy.RETAIN : cdk.RemovalPolicy.DESTROY,
      pointInTimeRecovery: isProd,
      encryption: dynamodb.TableEncryption.AWS_MANAGED,
    });

    // GSI for movie queries
    table.addGlobalSecondaryIndex({
      indexName: 'GSI1',
      partitionKey: { name: 'GSI1PK', type: dynamodb.AttributeType.STRING },
      sortKey: { name: 'GSI1SK', type: dynamodb.AttributeType.STRING },
    });

    // GSI for user queries
    table.addGlobalSecondaryIndex({
      indexName: 'GSI2',
      partitionKey: { name: 'GSI2PK', type: dynamodb.AttributeType.STRING },
      sortKey: { name: 'GSI2SK', type: dynamodb.AttributeType.STRING },
    });

    // SNS Topics for Push Notifications
    const dailyRecsTopic = new sns.Topic(this, 'DailyRecsTopic', {
      topicName: `watchnext-daily-recs-${stage}`,
      displayName: 'WatchNext Daily Recommendations',
    });

    const newContentTopic = new sns.Topic(this, 'NewContentTopic', {
      topicName: `watchnext-new-content-${stage}`,
      displayName: 'WatchNext New Content',
    });

    const watchlistUpdatesTopic = new sns.Topic(this, 'WatchlistUpdatesTopic', {
      topicName: `watchnext-watchlist-updates-${stage}`,
      displayName: 'WatchNext Watchlist Updates',
    });

    // Cognito User Pool
    const userPool = new cognito.UserPool(this, 'UserPool', {
      userPoolName: `watchnext-users-${stage}`,
      selfSignUpEnabled: true,
      signInAliases: { email: true },
      autoVerify: { email: true },
      passwordPolicy: {
        minLength: 8,
        requireLowercase: true,
        requireUppercase: true,
        requireDigits: true,
        requireSymbols: false,
      },
      accountRecovery: cognito.AccountRecovery.EMAIL_ONLY,
      removalPolicy: isProd ? cdk.RemovalPolicy.RETAIN : cdk.RemovalPolicy.DESTROY,
    });

    // Cognito Domain for Hosted UI
    const userPoolDomain = userPool.addDomain('UserPoolDomain', {
      cognitoDomain: {
        domainPrefix: `watchnext-${stage}`,
      },
    });

    // Identity Providers (Google, Facebook, Microsoft)
    const googleProvider = new cognito.UserPoolIdentityProviderGoogle(this, 'GoogleProvider', {
      userPool,
      clientId: process.env.GOOGLE_CLIENT_ID || 'placeholder-google-client-id',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || 'placeholder-google-secret',
      scopes: ['email', 'profile', 'openid'],
      attributeMapping: {
        email: cognito.ProviderAttribute.GOOGLE_EMAIL,
        givenName: cognito.ProviderAttribute.GOOGLE_GIVEN_NAME,
        familyName: cognito.ProviderAttribute.GOOGLE_FAMILY_NAME,
      },
    });

    const facebookProvider = new cognito.UserPoolIdentityProviderFacebook(this, 'FacebookProvider', {
      userPool,
      clientId: process.env.FACEBOOK_APP_ID || 'placeholder-facebook-app-id',
      clientSecret: process.env.FACEBOOK_APP_SECRET || 'placeholder-facebook-secret',
      scopes: ['email', 'public_profile'],
      attributeMapping: {
        email: cognito.ProviderAttribute.FACEBOOK_EMAIL,
        givenName: cognito.ProviderAttribute.FACEBOOK_NAME,
      },
    });

    const microsoftProvider = new cognito.UserPoolIdentityProviderOidc(this, 'MicrosoftProvider', {
      userPool,
      name: 'Microsoft',
      clientId: process.env.MICROSOFT_CLIENT_ID || 'placeholder-microsoft-client-id',
      clientSecret: process.env.MICROSOFT_CLIENT_SECRET || 'placeholder-microsoft-secret',
      issuerUrl: 'https://login.microsoftonline.com/common/v2.0',
      scopes: ['email', 'profile', 'openid'],
      attributeMapping: {
        email: cognito.ProviderAttribute.other('email'),
        givenName: cognito.ProviderAttribute.other('given_name'),
        familyName: cognito.ProviderAttribute.other('family_name'),
      },
    });

    const userPoolClient = userPool.addClient('WebClient', {
      authFlows: {
        userPassword: true,
        userSrp: true,
      },
      oAuth: {
        flows: { authorizationCodeGrant: true },
        scopes: [cognito.OAuthScope.EMAIL, cognito.OAuthScope.OPENID, cognito.OAuthScope.PROFILE],
        callbackUrls: [
          'http://localhost:5173/auth/callback',
          `https://${distribution.distributionDomainName}/auth/callback`,
        ],
        logoutUrls: [
          'http://localhost:5173',
          `https://${distribution.distributionDomainName}`,
        ],
      },
      supportedIdentityProviders: [
        cognito.UserPoolClientIdentityProvider.GOOGLE,
        cognito.UserPoolClientIdentityProvider.FACEBOOK,
        cognito.UserPoolClientIdentityProvider.custom('Microsoft'),
      ],
    });

    userPoolClient.node.addDependency(googleProvider);
    userPoolClient.node.addDependency(facebookProvider);
    userPoolClient.node.addDependency(microsoftProvider);

    // Lambda Functions
    const signupLambda = new nodejs.NodejsFunction(this, 'SignupFunction', {
      entry: path.join(__dirname, '../../backend-auth/src/signup.ts'),
      handler: 'handler',
      runtime: lambda.Runtime.NODEJS_18_X,
      environment: {
        USER_POOL_CLIENT_ID: userPoolClient.userPoolClientId,
      },
      timeout: cdk.Duration.seconds(10),
    });

    const loginLambda = new nodejs.NodejsFunction(this, 'LoginFunction', {
      entry: path.join(__dirname, '../../backend-auth/src/login.ts'),
      handler: 'handler',
      runtime: lambda.Runtime.NODEJS_18_X,
      environment: {
        USER_POOL_CLIENT_ID: userPoolClient.userPoolClientId,
      },
      timeout: cdk.Duration.seconds(10),
    });

    const waitlistLambda = new nodejs.NodejsFunction(this, 'WaitlistFunction', {
      entry: path.join(__dirname, '../../backend-content/src/waitlist.ts'),
      handler: 'handler',
      runtime: lambda.Runtime.NODEJS_18_X,
      environment: {
        TABLE_NAME: table.tableName,
      },
      timeout: cdk.Duration.seconds(10),
    });

    const partnershipLambda = new nodejs.NodejsFunction(this, 'PartnershipFunction', {
      entry: path.join(__dirname, '../../backend-content/src/partnership.ts'),
      handler: 'handler',
      runtime: lambda.Runtime.NODEJS_18_X,
      environment: {
        TABLE_NAME: table.tableName,
      },
      timeout: cdk.Duration.seconds(10),
    });

    const onboardingSaveLambda = new nodejs.NodejsFunction(this, 'OnboardingSaveFunction', {
      entry: path.join(__dirname, '../../backend-content/src/onboarding.ts'),
      handler: 'save',
      runtime: lambda.Runtime.NODEJS_18_X,
      environment: {
        TABLE_NAME: table.tableName,
      },
      timeout: cdk.Duration.seconds(10),
    });

    const onboardingGetLambda = new nodejs.NodejsFunction(this, 'OnboardingGetFunction', {
      entry: path.join(__dirname, '../../backend-content/src/onboarding.ts'),
      handler: 'get',
      runtime: lambda.Runtime.NODEJS_18_X,
      environment: {
        TABLE_NAME: table.tableName,
      },
      timeout: cdk.Duration.seconds(10),
    });

    const onboardingUpdateLambda = new nodejs.NodejsFunction(this, 'OnboardingUpdateFunction', {
      entry: path.join(__dirname, '../../backend-content/src/onboarding.ts'),
      handler: 'update',
      runtime: lambda.Runtime.NODEJS_18_X,
      environment: {
        TABLE_NAME: table.tableName,
      },
      timeout: cdk.Duration.seconds(10),
    });

    const swipeLambda = new nodejs.NodejsFunction(this, 'SwipeFunction', {
      entry: path.join(__dirname, '../../backend-content/src/swipe.ts'),
      handler: 'handler',
      runtime: lambda.Runtime.NODEJS_18_X,
      environment: {
        TABLE_NAME: table.tableName,
      },
      timeout: cdk.Duration.seconds(10),
    });

    const feedLambda = new nodejs.NodejsFunction(this, 'FeedFunction', {
      entry: path.join(__dirname, '../../backend-content/src/feed.ts'),
      handler: 'handler',
      runtime: lambda.Runtime.NODEJS_18_X,
      timeout: cdk.Duration.seconds(10),
    });

    // Grant permissions
    userPool.grant(signupLambda, 'cognito-idp:SignUp');
    userPool.grant(loginLambda, 'cognito-idp:InitiateAuth');
    table.grantWriteData(waitlistLambda);
    table.grantWriteData(partnershipLambda);
    table.grantReadWriteData(onboardingSaveLambda);
    table.grantReadData(onboardingGetLambda);
    table.grantReadWriteData(onboardingUpdateLambda);
    table.grantWriteData(swipeLambda);

    // API Gateway
    const api = new apigateway.RestApi(this, 'Api', {
      restApiName: `watchnext-api-${stage}`,
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: ['Content-Type', 'Authorization'],
      },
    });

    const auth = api.root.addResource('auth');
    auth.addResource('signup').addMethod('POST', new apigateway.LambdaIntegration(signupLambda));
    auth.addResource('login').addMethod('POST', new apigateway.LambdaIntegration(loginLambda));

    const waitlist = api.root.addResource('waitlist');
    waitlist.addMethod('POST', new apigateway.LambdaIntegration(waitlistLambda));

    const partnership = api.root.addResource('partnership');
    partnership.addMethod('POST', new apigateway.LambdaIntegration(partnershipLambda));

    const profile = api.root.addResource('profile');
    const onboarding = profile.addResource('onboarding');
    onboarding.addMethod('POST', new apigateway.LambdaIntegration(onboardingSaveLambda));
    onboarding.addMethod('PUT', new apigateway.LambdaIntegration(onboardingUpdateLambda));
    const onboardingUser = onboarding.addResource('{userId}');
    onboardingUser.addMethod('GET', new apigateway.LambdaIntegration(onboardingGetLambda));

    const swipe = api.root.addResource('swipe');
    swipe.addMethod('POST', new apigateway.LambdaIntegration(swipeLambda));

    const feed = api.root.addResource('feed');
    feed.addMethod('GET', new apigateway.LambdaIntegration(feedLambda));

    // Outputs
    new cdk.CfnOutput(this, 'WebBucketName', {
      value: webBucket.bucketName,
      description: 'S3 bucket for web app',
    });

    new cdk.CfnOutput(this, 'DistributionDomainName', {
      value: distribution.distributionDomainName,
      description: 'CloudFront distribution domain',
    });

    new cdk.CfnOutput(this, 'DistributionId', {
      value: distribution.distributionId,
      description: 'CloudFront distribution ID',
    });

    new cdk.CfnOutput(this, 'TableName', {
      value: table.tableName,
      description: 'DynamoDB table name',
    });

    new cdk.CfnOutput(this, 'DailyRecsTopicArn', {
      value: dailyRecsTopic.topicArn,
      description: 'SNS topic for daily recommendations',
    });

    new cdk.CfnOutput(this, 'UserPoolId', {
      value: userPool.userPoolId,
      description: 'Cognito User Pool ID',
    });

    new cdk.CfnOutput(this, 'UserPoolClientId', {
      value: userPoolClient.userPoolClientId,
      description: 'Cognito User Pool Client ID',
    });

    new cdk.CfnOutput(this, 'CognitoDomain', {
      value: userPoolDomain.domainName,
      description: 'Cognito Hosted UI domain',
    });

    new cdk.CfnOutput(this, 'ApiEndpoint', {
      value: api.url,
      description: 'API Gateway endpoint',
    });
  }
}
